"""gs_quant_lab: Goldman's gs-quant on plain price series, no Goldman login. Skipped where gs-quant isn't installed."""
import datetime as dt
import json
import math
import sys
from pathlib import Path

import numpy as np
import pytest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import gs_quant_lab as G  # noqa: E402

ts = pytest.importorskip("gs_quant.timeseries")


def _days(n):
    d0, out = dt.date(2025, 1, 1), []
    while len(out) < n:
        if d0.weekday() < 5:
            out.append(d0.isoformat())
        d0 += dt.timedelta(days=1)
    return out


def _walk(n, mu, sd, seed):
    r = np.random.default_rng(seed).normal(mu, sd, n - 1)
    return list(100 * np.exp(np.concatenate([[0], np.cumsum(r)])))


def test_numbers_match_hand_calculation():
    d = _days(253)
    c = _walk(253, 0.001, 0.02, 1)
    s = G._series(d, c)
    o = G.stats(ts, s, None, 0.065)
    r = np.diff(c[-21:]) / np.array(c[-21:-1])
    assert o["vol20"] == pytest.approx(np.std(r, ddof=1) * math.sqrt(252) * 100, rel=0.02)
    pk, mdd = c[0], 0.0
    for v in c[1:]:
        pk = max(pk, v)
        mdd = min(mdd, v / pk - 1)
    assert o["mdd"] == pytest.approx(mdd * 100, abs=0.2)
    assert 0 <= o["rsi"] <= 100 and o["macd"] in (1, -1) and o["sharpe"] is not None


def test_beta_against_itself_is_one_and_split_is_cut():
    d = _days(253)
    c = _walk(253, 0.0005, 0.015, 2)
    nx = G._series(d, c)
    o = G.stats(ts, nx, nx, 0.065)
    assert o["beta"] == pytest.approx(1, abs=1e-6) and o["corr"] == pytest.approx(1, abs=1e-6)
    c2 = c[:200] + [x / 5 for x in c[200:]]               # a 1:5 split
    assert len(G._series(d, c2)) == 53


def test_run_writes_rows_and_lists_goldman_only_parts(tmp_path):
    (tmp_path / "docs").mkdir()
    d = _days(253)
    data = {"AAA": {"d": d, "c": _walk(253, 0.001, 0.02, 3)}, "SHORT": {"d": d[-50:], "c": _walk(50, 0, 0.02, 4)}}
    msg = G.run(data, {"d": d, "c": _walk(253, 0.0004, 0.01, 5)}, tmp_path)
    doc = json.loads((tmp_path / "docs/gsquant.json").read_text())
    assert "2 rows" in msg and set(doc["rows"]) == {"Nifty 50", "AAA"}
    assert doc["rows"]["AAA"]["beta"] is not None and doc["needs_goldman"] and doc["lib"].startswith("gs-quant")
