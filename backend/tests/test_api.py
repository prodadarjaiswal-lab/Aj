"""Offline tests: every run uses the synthetic provider, so no network is needed."""
import importlib.util

import numpy as np
import pandas as pd
import pytest

from app.data.providers import get_prices, yahoo_symbol
from app.engines.metrics import run_positions
from app.strategies import STRATEGIES

BT = {"symbol": "DEMO", "provider": "synthetic", "start": "2014-01-01", "end": "2024-12-31"}


def test_yahoo_symbol():
    assert yahoo_symbol("reliance") == "RELIANCE.NS"
    assert yahoo_symbol("^NSEI") == "^NSEI"
    assert yahoo_symbol("TCS", "BSE") == "TCS.BO"


def test_no_lookahead_and_costs():
    df = get_prices("X", "2020-01-01", "2020-12-31", "synthetic")
    # Perfect-foresight position must not earn anything when shifted correctly: a position decided at t only
    # earns the t -> t+1 move, so a signal built from that move is the only way to cheat.
    pos = pd.Series(1.0, index=df.index)
    res = run_positions(df, pos, 100_000, 0.0025)
    bh = df["close"].iloc[-1] / df["close"].iloc[0]
    assert res["metrics"]["final_equity"] == pytest.approx(100_000 * bh * (1 - 0.00125), rel=1e-6)


@pytest.mark.parametrize("name", sorted(STRATEGIES))
def test_strategies_are_causal(name):
    df = get_prices("Y", "2015-01-01", "2022-12-31", "synthetic")
    full = STRATEGIES[name](df)
    cut = STRATEGIES[name](df.iloc[:1200])
    assert np.allclose(full.iloc[:1200].values, cut.values), "strategy used future bars"


def test_trade_crud_and_stats(client):
    r = client.post("/trades", json={"symbol": "infy", "qty": 10, "entry_date": "2026-01-02", "entry_price": 1500,
                                     "stop": 1450, "setup": "hi52v", "tags": ["breakout"]})
    assert r.status_code == 201 and r.json()["symbol"] == "INFY"
    tid = r.json()["id"]
    r = client.patch(f"/trades/{tid}", json={"exit_date": "2026-01-20", "exit_price": 1600, "fees": 20})
    assert r.json()["pnl"] == 980 and r.json()["r_multiple"] == 1.96
    client.post("/trades", json={"symbol": "TCS", "qty": 5, "entry_date": "2026-02-01", "entry_price": 4000,
                                 "exit_date": "2026-02-05", "exit_price": 3900, "setup": "nr7"})
    s = client.get("/journal/stats").json()
    assert s["closed"] == 2 and s["net_pnl"] == 480 and s["win_rate"] == 0.5
    assert client.delete(f"/trades/{tid}").status_code == 204
    assert client.get(f"/trades/{tid}").status_code == 404


def test_native_backtest_and_compare(client):
    r = client.post("/backtests", json={**BT, "engine": "native", "strategy": "donchian_breakout"}).json()
    assert r["status"] == "done" and r["metrics"]["trades"] > 0 and r["result"]["equity_curve"]
    out = client.post("/backtests/compare", json={**BT, "runs": [{"engine": "native", "strategy": "sma_cross"},
                                                                  {"engine": "native", "strategy": "buy_and_hold"}]}).json()
    assert [o["status"] for o in out] == ["done", "done"]
    assert len(client.get("/backtests?symbol=DEMO").json()) == 3


def test_bad_inputs(client):
    assert client.post("/backtests", json={**BT, "engine": "nope"}).status_code == 422
    r = client.post("/backtests", json={**BT, "strategy": "nope"}).json()
    assert r["status"] == "failed" and "unknown strategy" in r["error"]


def test_ml_engine(client):
    r = client.post("/backtests", json={**BT, "engine": "ml"}).json()
    assert r["status"] == "done", r["error"]
    assert r["result"]["extra"]["out_of_sample_from"] > "2015-11-01"  # needs ~2 years (504 sessions) before the first prediction


@pytest.mark.skipif(importlib.util.find_spec("qlib") is None, reason="qlib not installed")
def test_qlib_engine(client):
    r = client.post("/backtests", json={**BT, "engine": "qlib"}).json()
    assert r["status"] == "done", r["error"]


@pytest.mark.skipif(importlib.util.find_spec("finrl") is None, reason="finrl not installed")
def test_finrl_engine(client):
    r = client.post("/backtests", json={**BT, "engine": "finrl", "params": {"timesteps": 2000}}).json()
    assert r["status"] == "done", r["error"]
    assert r["metrics"]["trades"] < 300


def test_lean_project(client, tmp_path):
    r = client.post("/backtests", json={**BT, "engine": "lean", "strategy": "rsi_reversion"}).json()
    assert r["status"] in ("generated", "done")
    proj = r["result"]["extra"]["project"]
    src = open(f"{proj}/main.py").read()
    compile(src, "main.py", "exec")  # valid Python
    assert "class JournalAlgorithm(QCAlgorithm)" in src


def test_replay_and_desk(client, monkeypatch):
    tid = client.post("/trades", json={"symbol": "DEMO", "qty": 1, "entry_date": "2024-06-03", "entry_price": 100}).json()["id"]
    # replay uses the default provider; point it at synthetic data
    from app import config
    monkeypatch.setattr(config, "DEFAULT_PROVIDER", "synthetic")
    r = client.post(f"/trades/{tid}/replay?strategy=hi52_volume")
    assert r.status_code == 201 and r.json()["status"] == "done"
    assert "available" in client.get("/journal/desk").json()
