"""gs-quant lab: Goldman Sachs' open-source gs-quant library (Apache-2.0) run on our own Dhan closes. Writes docs/gsquant.json.

ADARSH 12 Dec 2026: "install in the live trading terminal all of the quants in that GitHub repo ... it does not need the
Goldman Sachs account, do it without it." gs-quant's timeseries toolkit is plain maths on a price series and runs with no
Goldman login; everything that reads Goldman's own data (their Marquee reports, factor models, rates curves, assets) needs a
Goldman session and is left out. The probe that sorted the two is kept in NO_ACCOUNT / NEEDS_GOLDMAN below.

Per stock (Nifty 500, last 252 sessions of Dhan daily closes, Nifty 50 as the benchmark):
  vol20 / vol60   annualised volatility of daily returns, %          gs_quant.timeseries.volatility
  mdd             worst peak-to-bottom fall in the last year, %      gs_quant.timeseries.max_drawdown
  beta / corr     vs Nifty 50, 1 year of daily returns               gs_quant.timeseries.beta / correlation
  sharpe          1-year Sharpe after the cash rate                  excess_returns_pure + get_ratio_pure, our own cash account
                  (gs-quant's sharpe_ratio() wants Goldman's USD/EUR rate curve, so the rate is passed in instead)
  rsi             14-day RSI                                         gs_quant.timeseries.relative_strength_index
  z20             price vs its 20-day average, in standard deviations gs_quant.timeseries.zscores
  bb              where the price sits in its 20-day Bollinger band (0 = lower band, 1 = upper)  bollinger_bands
  macd            MACD (12, 26) above or below its 9-day signal line gs_quant.timeseries.macd

Nothing here fetches prices or trades. A missing gs-quant leaves a note and the page keeps its own numbers.
"""
from __future__ import annotations

import datetime as dt
import json
import math
import warnings
from pathlib import Path

N = 252                  # one year of sessions
MIN_N = 120              # fewer closes than this and a stock gets no row
BAD_MOVE = 0.40          # a one-day move above 40% is a split or bad tick (same rule as risklab / tech_model)
IST = dt.timezone(dt.timedelta(hours=5, minutes=30))

# What the offline probe on 12 Dec 2026 found (gs-quant 2.5.1, no Goldman login): 101 timeseries functions run on a plain
# price series; 84 stop with "GsSession is not initialised" because they read Goldman data (Marquee report ids, factor
# risk models, Goldman's risk-free curves); 145 take a Goldman asset, index or basket id. Of 155 modules, 153 import; the two
# that don't (markets.factor_analytics, mcp) only miss the optional plotly / pydantic packages, not a login.
USED = ["volatility", "max_drawdown", "beta", "correlation", "excess_returns_pure", "get_ratio_pure",
        "relative_strength_index", "zscores", "bollinger_bands", "macd"]
NEEDS_GOLDMAN = {
    "sharpe_ratio, excess_returns_": "Goldman's USD/EUR/GBP risk-free curves (we pass our own cash rate instead)",
    "calmar_ratio, sortino_ratio, information_ratio, jensen_alpha, tracking_error, r_squared, hit_rate, "
    "kurtosis, skewness, downside_risk, drawdown_length, max_recovery_period, realized_var, annual_risk, alpha":
        "a Goldman Marquee performance-report id",
    "portfolio_* (37 functions)": "a portfolio saved in a Goldman Marquee account",
    "factor_* , thematic_*": "Goldman's factor risk models",
    "measures on assets (implied vol, swap rates, FX forwards, ...)": "a Goldman asset id and Goldman market data",
}


def _clean(c):
    import numpy as np
    c = np.asarray(c, float)
    ok = np.isfinite(c) & (c > 0)
    c = c[ok]
    if len(c) < 2:
        return c, ok
    bad = np.nonzero(np.abs(c[1:] / c[:-1] - 1) > BAD_MOVE)[0]
    return (c[bad[-1] + 1:] if len(bad) else c), ok


def _series(d, c):
    """Last N+1 good closes as a pandas Series on a date index (splits/bad ticks cut off as in risklab)."""
    import pandas as pd
    import numpy as np
    d = np.asarray(d)
    cc, ok = _clean(c)
    dd = d[ok][len(d[ok]) - len(cc):]
    s = pd.Series(cc, index=pd.to_datetime(dd)).tail(N + 1)
    return s[~s.index.duplicated(keep="last")]


def _last(x):
    try:
        v = float(x.dropna().iloc[-1])
        return v if math.isfinite(v) else None
    except Exception:
        return None


def _r(v, k=2):
    return None if v is None else round(v, k)


def stats(ts, s, nifty=None, rf: float = 0.065) -> dict:
    """gs-quant numbers for one price series (ts = gs_quant.timeseries). Each measure is guarded on its own."""
    import pandas as pd
    out = {}
    n = len(s) - 1
    w = min(n, N)

    def g(k, f, digits=2):
        try:
            v = f()
            out[k] = _r(v, digits)
        except Exception:
            out[k] = None
    g("vol20", lambda: _last(ts.volatility(s, 20)), 1)
    g("vol60", lambda: _last(ts.volatility(s, 60)), 1)
    g("mdd", lambda: _last(ts.max_drawdown(s, w)) * 100, 1)
    days = (s.index - s.index[0]).days.to_numpy()
    spot = pd.Series(100 * (1 + rf) ** (days / 365.0), index=s.index)            # a cash account growing at rf: the level
                                                                                 # series gs-quant's own rate curves give
    g("sharpe", lambda: _last(ts.get_ratio_pure(ts.excess_returns_pure(s, spot), max(2, len(s) - 2))), 2)   # a full-length
    # window leaves get_ratio_pure nothing after its ramp, so the window is the series less two sessions
    g("rsi", lambda: _last(ts.relative_strength_index(s, 14)), 0)
    g("z20", lambda: _last(ts.zscores(s, 20)), 2)

    def bb():
        b = ts.bollinger_bands(s, 20, 2)
        lo, hi = _last(b.iloc[:, 0]), _last(b.iloc[:, 1])
        return (float(s.iloc[-1]) - lo) / (hi - lo) if lo is not None and hi is not None and hi > lo else None
    g("bb", bb, 2)

    def mac():
        m = ts.macd(s, 12, 26, 1)
        sig = ts.exponential_moving_average(m, 2 / (9 + 1))
        a, b = _last(m), _last(sig)
        return None if a is None or b is None else (1 if a > b else -1)
    g("macd", mac, 0)
    if nifty is not None:
        both = pd.concat([s, nifty], axis=1, join="inner").dropna()
        if len(both) > 60:
            x, y = both.iloc[:, 0], both.iloc[:, 1]
            g("beta", lambda: _last(ts.beta(x, y, len(both) - 1)), 2)
            g("corr", lambda: _last(ts.correlation(x, y, len(both) - 1)), 2)
    out["n"] = n
    return out


def run(data: dict, nifty: dict, root, rf: float = 0.065, now: dt.datetime | None = None) -> str:
    root = Path(root)
    now = now or dt.datetime.now(IST)
    path = root / "docs/gsquant.json"
    try:
        warnings.filterwarnings("ignore")
        import logging
        logging.getLogger("gs_quant").setLevel(logging.CRITICAL)
        import gs_quant.timeseries as ts
        from importlib.metadata import version
        ver = version("gs-quant")
    except Exception as e:
        doc = {"asof": None, "built": now.isoformat(timespec="minutes"), "lib": None,
               "note": f"gs-quant unavailable ({type(e).__name__}: {str(e)[:80]})"}
        path.write_text(json.dumps(doc, separators=(",", ":")), encoding="utf-8")
        return "gs-quant lab: " + doc["note"]
    nx = _series(nifty["d"], nifty["c"]) if nifty and nifty.get("c") else None
    rows, failed = {}, []
    if nx is not None and len(nx) > MIN_N:
        rows["Nifty 50"] = stats(ts, nx, None, rf)
    for sym, o in data.items():
        try:
            s = _series(o["d"], o["c"])
            if len(s) <= MIN_N:
                continue
            rows[sym] = stats(ts, s, nx, rf)
        except Exception as e:
            failed.append(f"{sym}: {type(e).__name__}")
    asof = nifty["d"][-1] if nifty and nifty.get("d") else None
    doc = {"asof": asof, "built": now.isoformat(timespec="minutes"), "lib": f"gs-quant {ver}", "rf": rf,
           "used": USED, "needs_goldman": NEEDS_GOLDMAN, "failed": failed[:20], "rows": rows}
    path.write_text(json.dumps(doc, separators=(",", ":")), encoding="utf-8")
    return f"gs-quant lab: {len(rows)} rows to {asof} with {doc['lib']}" + (f", {len(failed)} failed" if failed else "")


def main() -> int:
    """Offline run on the page's chart data (docs/chart-data.json, 250 sessions): python gs_quant_lab.py --root ../.."""
    import sys
    root = Path(sys.argv[sys.argv.index("--root") + 1]) if "--root" in sys.argv else Path("../..")
    cd = json.loads((root / "docs/chart-data.json").read_text(encoding="utf-8"))
    d = cd["d"]
    data = {k: {"d": d[-len(v["c"]):], "c": v["c"]} for k, v in cd["s"].items() if k != "NIFTY"}
    nf = cd["s"].get("NIFTY") or {}
    print(run(data, {"d": d[-len(nf.get("c", [])):], "c": nf.get("c", [])}, root))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
