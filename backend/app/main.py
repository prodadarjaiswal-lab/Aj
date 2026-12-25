"""Trading journal backend.

Run:  uvicorn app.main:app --reload   (from the backend/ folder), then open http://127.0.0.1:8000/docs
"""
from __future__ import annotations

import json
import traceback

from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from . import config, db, journal, strategies
from .data.providers import PROVIDERS, DataError, get_prices
from .engines.base import BacktestRequest
from .engines.metrics import to_payload
from .engines.registry import ENGINES, describe as describe_engines

app = FastAPI(title="Trading Journal Backend", version="0.1.0",
              description="Your trades, market data, and back-tests on native, ML (ML4T), qlib, FinRL and LEAN engines. "
                          "Research software, not advice.")
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])


# ---------- meta ----------
@app.get("/health")
def health():
    return {"ok": True, "db": str(db.path()), "desk_ledger": config.DESK_LEDGER.exists()}


@app.get("/engines")
def engines():
    return describe_engines()


@app.get("/strategies")
def list_strategies():
    return strategies.describe()


# ---------- market data ----------
@app.get("/prices/{symbol}")
def prices(symbol: str, start: str | None = None, end: str | None = None, provider: str | None = None,
           exchange: str = "NSE", limit: int = Query(500, le=5000)):
    try:
        df = get_prices(symbol, start, end, provider, exchange)
    except DataError as e:
        raise HTTPException(422, str(e))
    df = df.tail(limit)
    return {"symbol": symbol.upper(), "provider": provider or config.DEFAULT_PROVIDER, "providers": PROVIDERS,
            "bars": [{"date": str(i.date()), **{k: round(float(v), 4) for k, v in r.items()}} for i, r in df.iterrows()]}


# ---------- trades ----------
class TradeIn(BaseModel):
    symbol: str
    side: str = Field("long", pattern="^(long|short)$")
    qty: float = Field(..., gt=0)
    entry_date: str
    entry_price: float = Field(..., gt=0)
    exit_date: str | None = None
    exit_price: float | None = Field(None, gt=0)
    stop: float | None = None
    target: float | None = None
    fees: float = 0
    setup: str | None = Field(None, description="e.g. a desk signal like hi52v, don55, nr7")
    tags: list[str] = []
    notes: str | None = None


class TradePatch(BaseModel):
    exit_date: str | None = None
    exit_price: float | None = None
    stop: float | None = None
    target: float | None = None
    fees: float | None = None
    setup: str | None = None
    tags: list[str] | None = None
    notes: str | None = None


FIELDS = list(TradeIn.model_fields)


@app.post("/trades", status_code=201)
def add_trade(t: TradeIn):
    d = t.model_dump()
    d["symbol"] = d["symbol"].upper()
    d["tags"] = json.dumps(d["tags"])
    with db.connect() as con:
        cur = con.execute(f"INSERT INTO trades ({','.join(FIELDS)}) VALUES ({','.join('?' * len(FIELDS))})",
                          [d[k] for k in FIELDS])
        row = con.execute("SELECT * FROM trades WHERE id=?", (cur.lastrowid,)).fetchone()
    return journal.trade_pnl(db.row_to_trade(row))


@app.get("/trades")
def list_trades(symbol: str | None = None, setup: str | None = None, open_only: bool = False):
    q, args = "SELECT * FROM trades WHERE 1=1", []
    if symbol:
        q, args = q + " AND symbol=?", args + [symbol.upper()]
    if setup:
        q, args = q + " AND setup=?", args + [setup]
    if open_only:
        q += " AND exit_price IS NULL"
    with db.connect() as con:
        rows = con.execute(q + " ORDER BY entry_date DESC, id DESC", args).fetchall()
    return [journal.trade_pnl(db.row_to_trade(r)) for r in rows]


def _get_trade(con, tid: int) -> dict:
    row = con.execute("SELECT * FROM trades WHERE id=?", (tid,)).fetchone()
    if not row:
        raise HTTPException(404, "trade not found")
    return db.row_to_trade(row)


@app.get("/trades/{tid}")
def get_trade(tid: int):
    with db.connect() as con:
        return journal.trade_pnl(_get_trade(con, tid))


@app.patch("/trades/{tid}")
def update_trade(tid: int, patch: TradePatch):
    d = {k: v for k, v in patch.model_dump(exclude_unset=True).items()}
    if "tags" in d:
        d["tags"] = json.dumps(d["tags"] or [])
    with db.connect() as con:
        _get_trade(con, tid)
        if d:
            con.execute(f"UPDATE trades SET {', '.join(f'{k}=?' for k in d)} WHERE id=?", [*d.values(), tid])
        return journal.trade_pnl(_get_trade(con, tid))


@app.delete("/trades/{tid}", status_code=204)
def delete_trade(tid: int):
    with db.connect() as con:
        _get_trade(con, tid)
        con.execute("DELETE FROM trades WHERE id=?", (tid,))


@app.get("/journal/stats")
def journal_stats():
    with db.connect() as con:
        rows = [db.row_to_trade(r) for r in con.execute("SELECT * FROM trades").fetchall()]
    return journal.stats(rows)


@app.get("/journal/desk")
def desk():
    """The desk's ledger (journal/recommendations.json): every trade plan it printed, scored on later bars."""
    return journal.desk_ledger()


@app.get("/journal/desk/recs")
def desk_recs(symbol: str | None = None, status: str | None = None, signal: str | None = None, limit: int = 200):
    return journal.desk_recs(symbol, status, signal, limit)


# ---------- back-tests ----------
def run_backtest(req: BacktestRequest) -> dict:
    if req.engine not in ENGINES:
        raise HTTPException(422, f"unknown engine {req.engine!r}; pick one of {sorted(ENGINES)}")
    eng = ENGINES[req.engine]
    ok, why = eng.available()
    if not ok:
        raise HTTPException(422, f"{req.engine} engine is not installed: {why}")
    cost = config.ROUND_TRIP_COST if req.cost_round_trip is None else req.cost_round_trip
    try:
        df = get_prices(req.symbol, req.start, req.end, req.provider, req.exchange)
    except DataError as e:
        raise HTTPException(422, str(e))
    status, error, payload = "done", None, None
    try:
        res = eng.run(df, req, cost)
        if "equity" in res:
            payload = to_payload(res)
        else:  # e.g. lean without a CLI: nothing to score yet
            status, payload = res.get("status", "generated"), {"metrics": None, "extra": res.get("extra")}
    except ValueError as e:
        status, error = "failed", str(e)
    except Exception as e:  # keep the run on record with the traceback tail
        status, error = "failed", f"{type(e).__name__}: {e}\n{traceback.format_exc()[-1500:]}"
    with db.connect() as con:
        cur = con.execute(
            "INSERT INTO backtests (engine, strategy, symbol, request, metrics, result, status, error) VALUES (?,?,?,?,?,?,?,?)",
            (req.engine, req.strategy if req.engine in ("native", "lean") else None, req.symbol.upper(),
             req.model_dump_json(), json.dumps(payload["metrics"]) if payload and payload.get("metrics") else None,
             json.dumps(payload) if payload else None, status, error))
        row = con.execute("SELECT * FROM backtests WHERE id=?", (cur.lastrowid,)).fetchone()
    return db.row_to_backtest(row)


@app.post("/backtests", status_code=201)
def create_backtest(req: BacktestRequest):
    return run_backtest(req)


class CompareRequest(BaseModel):
    symbol: str
    runs: list[dict] = Field(..., description='e.g. [{"engine":"native","strategy":"sma_cross"},{"engine":"ml"}]')
    provider: str | None = None
    start: str | None = "2015-01-01"
    end: str | None = None
    capital: float = 100_000.0


@app.post("/backtests/compare", status_code=201)
def compare(req: CompareRequest):
    """Run several engines/strategies on the same symbol and dates; returns their metrics side by side."""
    base = req.model_dump(exclude={"runs"})
    out = []
    for r in req.runs:
        bt = run_backtest(BacktestRequest(**{**base, **r}))
        out.append({"id": bt["id"], "engine": bt["engine"], "strategy": bt["strategy"], "status": bt["status"],
                    "metrics": bt["metrics"], "error": bt["error"]})
    return out


@app.get("/backtests")
def list_backtests(symbol: str | None = None, engine: str | None = None, limit: int = 50):
    q, args = "SELECT * FROM backtests WHERE 1=1", []
    if symbol:
        q, args = q + " AND symbol=?", args + [symbol.upper()]
    if engine:
        q, args = q + " AND engine=?", args + [engine]
    with db.connect() as con:
        rows = con.execute(q + " ORDER BY id DESC LIMIT ?", args + [limit]).fetchall()
    return [db.row_to_backtest(r, full=False) for r in rows]


@app.get("/backtests/{bid}")
def get_backtest(bid: int):
    with db.connect() as con:
        row = con.execute("SELECT * FROM backtests WHERE id=?", (bid,)).fetchone()
    if not row:
        raise HTTPException(404, "back-test not found")
    return db.row_to_backtest(row)


@app.post("/trades/{tid}/replay", status_code=201)
def replay_trade(tid: int, engine: str = "native", strategy: str = "sma_cross", lookback_years: int = 5):
    """Back-test a strategy on a journaled trade's symbol over the years before and through the trade,
    so you can see whether the setup you took has an edge on that stock."""
    with db.connect() as con:
        t = _get_trade(con, tid)
    import pandas as pd

    start = (pd.Timestamp(t["entry_date"]) - pd.DateOffset(years=lookback_years)).strftime("%Y-%m-%d")
    end = t.get("exit_date") or None
    return run_backtest(BacktestRequest(symbol=t["symbol"], engine=engine, strategy=strategy, start=start, end=end))
