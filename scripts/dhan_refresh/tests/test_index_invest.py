import datetime as dt
import math
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import index_invest as II  # noqa: E402


def _series(n, f):
    d0 = dt.date(2015, 1, 1)
    days = [(d0 + dt.timedelta(days=i)).isoformat() for i in range(n)]
    return {"d": days, "c": [f(i) for i in range(n)]}


def test_buy_and_hold_matches_price():
    s = _series(800, lambda i: 100 * 1.0005 ** i)
    b = II.index_block("Nifty 50", s, None, 500000, 5000)
    bh = next(r for r in b["rows"] if r["k"] == "bh")
    assert bh["full"]["mdd"] > -0.002          # only the 0.10% entry cost
    assert bh["full"]["cagr"] > 0.15


def test_trend_sits_out_a_crash_and_signal_is_next_day():
    up = [100 * 1.001 ** i for i in range(600)]
    down = [up[-1] * 0.995 ** i for i in range(1, 300)]
    s = {"d": [(dt.date(2015, 1, 1) + dt.timedelta(days=i)).isoformat() for i in range(899)], "c": up + down}
    b = II.index_block("Nifty 50", s, None, 500000, 5000)
    bh = next(r for r in b["rows"] if r["k"] == "bh")["full"]
    tr = next(r for r in b["rows"] if r["k"] == "trend")["full"]
    assert tr["mdd"] > bh["mdd"]                       # smaller fall
    assert next(r for r in b["rows"] if r["k"] == "trend")["today"]["idx"] == 0.0


def test_gold_mix_and_pick_needs_long_history():
    s = _series(700, lambda i: 100 + 10 * math.sin(i / 20) + i * 0.05)
    g = _series(700, lambda i: 100 + i * 0.03)
    b = II.index_block("Nifty Bank", s, g, 500000, 5000)
    assert {r["k"] for r in b["rows"]} >= {"bh", "sip", "trend", "vt", "gold", "tgold"}
    assert b["provisional"] is True
