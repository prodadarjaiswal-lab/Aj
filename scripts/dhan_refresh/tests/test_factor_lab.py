"""Factor lab: a planted momentum edge is found, pure noise is not kept, splits are neutralised, the live record settles."""
import datetime as dt
import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import factor_lab as F  # noqa: E402


def _mk(edge: bool, seed=1, n=2400, s=300):
    rng = np.random.default_rng(seed)
    ds, x = [], dt.date(2016, 1, 1)
    while len(ds) < n:
        if x.weekday() < 5:
            ds.append(x.isoformat())
        x += dt.timedelta(days=1)
    nr = rng.normal(0.0004, 0.01, n)
    nc = 8000 * np.cumprod(1 + nr)
    data = {}
    for k in range(s):
        drift = rng.normal(0, 0.0003) if edge else 0.0
        r = 0.9 * nr + rng.normal(drift, 0.018, n)
        if k == 3:
            r[1500] = -0.5                    # a 1:2 split
        c = 100 * np.cumprod(1 + r)
        data[f"S{k}"] = {"d": ds, "c": list(c), "o": list(c), "h": list(c), "l": list(c), "v": [1e5] * n}
    return data, {"d": ds, "c": list(nc)}


def test_planted_momentum_is_kept():
    data, nifty = _mk(True)
    lab = F.run(data, nifty)
    assert "mom12_1" in lab["keep"]
    assert lab["rules"]["mom12_1"]["out"]["months"] >= 30


def test_noise_is_not_kept():
    data, nifty = _mk(False, seed=7)
    lab = F.run(data, nifty)
    assert lab["keep"] == []


def test_split_is_not_a_return():
    data, nifty = _mk(False)
    _, syms, P, R, _, _ = F.panel(data, nifty)
    assert np.nanmin(R) > -0.4


def test_record_adds_then_settles():
    data, nifty = _mk(True)
    lab = F.run(data, nifty)
    lab["leaning"] = lab["leaning"] or ["mom_nse"]
    cut = next(i for i in range(len(nifty["d"]) - 40, 0, -1) if nifty["d"][i][:7] != nifty["d"][i - 1][:7]) + 2
    early = {s: {k: (v[:cut] if isinstance(v, list) else v) for k, v in o.items()} for s, o in data.items()}
    lab0 = F.run(early, {"d": nifty["d"][:cut], "c": nifty["c"][:cut]})
    lab0["leaning"] = lab0["leaning"] or ["mom_nse"]
    rec = F.update_record({}, lab0, early, {"d": nifty["d"][:cut], "c": nifty["c"][:cut]})
    assert rec["months"] and not rec["months"][0].get("settled")
    rec = F.update_record(rec, lab, data, nifty)
    assert rec["months"][0].get("settled")
    picks = lab0["today"][rec["months"][0]["rule"]]
    assert all(p["qty"] * p["px"] <= F.CAPITAL / F.TOP + 1 for p in picks)
