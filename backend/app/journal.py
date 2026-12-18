"""Journal analytics: P&L of your own trades, and a read-only view of the desk's ledger."""
from __future__ import annotations

import json
from collections import defaultdict

from . import config


def trade_pnl(t: dict) -> dict:
    """Adds pnl, return and R-multiple to a closed trade (open trades get None)."""
    out = dict(t)
    sign = 1 if t["side"] == "long" else -1
    if t.get("exit_price") is None:
        out.update(pnl=None, ret=None, r_multiple=None)
        return out
    gross = (t["exit_price"] - t["entry_price"]) * t["qty"] * sign
    pnl = gross - (t.get("fees") or 0)
    out["pnl"] = round(pnl, 2)
    out["ret"] = round(pnl / (t["entry_price"] * t["qty"]), 5) if t["entry_price"] and t["qty"] else None
    risk = abs(t["entry_price"] - t["stop"]) * t["qty"] if t.get("stop") else None
    out["r_multiple"] = round(pnl / risk, 2) if risk else None
    return out


def stats(trades: list[dict]) -> dict:
    rows = [trade_pnl(t) for t in trades]
    closed = [r for r in rows if r["pnl"] is not None]
    wins = [r["pnl"] for r in closed if r["pnl"] > 0]
    losses = [r["pnl"] for r in closed if r["pnl"] <= 0]
    eq, peak, dd = 0.0, 0.0, 0.0
    for r in sorted(closed, key=lambda r: r.get("exit_date") or ""):
        eq += r["pnl"]
        peak = max(peak, eq)
        dd = min(dd, eq - peak)
    by_setup = defaultdict(list)
    for r in closed:
        by_setup[r.get("setup") or "(none)"].append(r["pnl"])
    rs = [r["r_multiple"] for r in closed if r["r_multiple"] is not None]
    return {
        "trades": len(rows), "open": len(rows) - len(closed), "closed": len(closed),
        "net_pnl": round(sum(r["pnl"] for r in closed), 2),
        "win_rate": round(len(wins) / len(closed), 3) if closed else None,
        "avg_win": round(sum(wins) / len(wins), 2) if wins else None,
        "avg_loss": round(sum(losses) / len(losses), 2) if losses else None,
        "profit_factor": round(sum(wins) / -sum(losses), 2) if losses and sum(losses) < 0 else None,
        "expectancy": round(sum(r["pnl"] for r in closed) / len(closed), 2) if closed else None,
        "avg_r": round(sum(rs) / len(rs), 2) if rs else None,
        "max_drawdown_rs": round(dd, 2),
        "by_setup": {k: {"trades": len(v), "net_pnl": round(sum(v), 2), "win_rate": round(sum(x > 0 for x in v) / len(v), 3)}
                     for k, v in sorted(by_setup.items())},
    }


def desk_ledger() -> dict:
    """Summary of journal/recommendations.json, the desk's every printed trade plan scored on later bars."""
    p = config.DESK_LEDGER
    if not p.exists():
        return {"available": False, "path": str(p)}
    d = json.loads(p.read_text(encoding="utf-8"))
    recs = d.get("recs", [])
    return {"available": True, "asof": d.get("asof"), "plans": len(recs), "summary": d.get("summary"),
            "note": d.get("note"), "latest": recs[-20:]}


def desk_recs(symbol: str | None = None, status: str | None = None, signal: str | None = None, limit: int = 200) -> list[dict]:
    p = config.DESK_LEDGER
    if not p.exists():
        return []
    recs = json.loads(p.read_text(encoding="utf-8")).get("recs", [])
    if symbol:
        recs = [r for r in recs if r.get("sym") == symbol.upper()]
    if status:
        recs = [r for r in recs if r.get("status") == status]
    if signal:
        recs = [r for r in recs if r.get("sig") == signal]
    return recs[-limit:]
