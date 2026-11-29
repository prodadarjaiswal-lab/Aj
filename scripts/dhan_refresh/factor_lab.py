"""Factor lab: back-test the stock-selection rules with the best published evidence for Indian equities, as real
monthly portfolios on the same Dhan daily history the desk uses, and keep only the ones that survive.

Why these rules (research, 29 Nov 2026; sources in journal/factor-research.md):
  * Momentum is the strongest priced factor in India: the IIMA Indian Fama-French-momentum data (Oct 1993 - Dec 2025)
    give WML +10.96% a year (vol 17.3%), more than value (HML +6.86%) or the market (+5.63%), but with crashes
    (-62% 2000-05, -53% 2008-09). NSE's Nifty200 Momentum 30 (6- and 12-month return / volatility, top 30) returned
    19.2% a year vs 15.1% for the Nifty 200 since Apr 2005, with a deeper drawdown (-68% vs -64%).
  * Low volatility: NSE's Alpha Low-Vol 30 returned 20.3% a year vs 13.5% for the Nifty 50 (Apr 2005 - May 2017),
    and blends with quality / low-vol fell much less in 2008 (-44% vs -67% for alpha alone).
  * Value (HML) and quality also earn premiums in India, but they need point-in-time fundamentals (book value,
    earnings and ROE as they were known on each past date). This repo stores only about 2 weeks of fundamentals and
    2 quarters of results, so value and quality CANNOT be back-tested honestly here; they are reported as untested,
    and a price-only proxy (3-year losers, De Bondt-Thaler long-term reversal) is tested instead.

Pre-registered rules (written 29 Nov 2026 before any result was seen; do not loosen them after a bad run):
  * Portfolio: on the first trading day of every month, rank the stocks with 252+ sessions of history and hold the
    top 30 (the NSE factor-index size), equal weight, from that day's close to the next month's first close.
  * Splits and bad ticks: any one-day move over 40% is treated as a split and counted as 0% (never as a gain or loss).
  * Costs: every name replaced at a rebalance pays a round trip of 0.35% (0.25% delivery charges from
    config/trading.json + 0.10% slippage). The first month pays half of that (buying only).
  * Outcomes, per month: excess = portfolio minus the equal-weighted average of all eligible stocks (the "average
    stock", which cancels the universe's small-cap tilt and part of its survivorship bias); net vs Nifty = portfolio
    minus charges minus the Nifty 50.
  * Split: in-sample = before the last 3 years; out-of-sample (OOS) = the last 3 years (same cut-off as the indicator lab).
  * KEEP only if: in-sample excess > 0 with t >= 2; OOS excess > 0 with a one-sided p-value that survives Holm's
    correction across all rules in this family (the many-ideas test); OOS net vs Nifty > 0 after charges; at least 30
    OOS months. "strict" also records whether it would survive Holm across these rules plus the 78 indicators
    already tested in indicator_lab.py.
  * LEANING: positive excess and positive net vs Nifty in BOTH periods, in-sample t >= 2, but not significant out of
    sample. A lead to watch, not proven.
  * Everything else is DROPPED. Survivorship bias: the universe is today's Nifty 500, which flatters every rule.
Research software, not advice.
"""
from __future__ import annotations

import datetime as dt
import math

import numpy as np

TOP = 30
COST_RT = 0.0035
OOS_YEARS = 3.0
ALPHA = 0.05
PRIOR_TESTS = 78           # indicators already tested in indicator_lab.py (for the "strict" flag)
CAPITAL = 500000
MAX_LOSS = 5000
STOP = 0.15                # per-name stop used for sizing the live picks (exit early if a name falls 15% from entry)

NAMES = {
    "mom12_1": "Momentum 12-1: top 30 by 12-month return, skipping the last month",
    "mom_nse": "Risk-adjusted momentum (NSE Momentum 30 style): 6- and 12-month return divided by volatility",
    "resid_mom": "Residual momentum: 12-1 month return left after the Nifty's move, divided by its own noise",
    "hi52": "Closest to the 52-week high",
    "lowvol": "Low volatility: lowest 1-year volatility",
    "lowbeta": "Low beta: least sensitive to the Nifty over 1 year",
    "mom_lowvol": "Momentum + low volatility blend (average of the two scores)",
    "mom_trend": "Momentum when the Nifty is above its 200-day average, low volatility when it is below",
    "ltrev": "3-year losers (price-only value proxy, long-term reversal)",
}
UNTESTED = {
    "value": "Value (cheap on book value or earnings): needs point-in-time fundamentals, which this repo does not store",
    "quality": "Quality (high ROE, low debt, steady earnings): needs point-in-time fundamentals, which this repo does not store",
}


def _z(x):
    """Cross-sectional z-score, NaN-safe, clipped at +/-3."""
    m, s = np.nanmean(x), np.nanstd(x)
    if not s or s != s:
        return np.zeros_like(x)
    return np.clip((x - m) / s, -3, 3)


def panel(data: dict, nifty: dict):
    """Aligned price index (splits neutralised) and daily returns: P[s, t], R[s, t]; NaN before a stock's first bar."""
    dates = list(nifty["d"])
    di = {d: i for i, d in enumerate(dates)}
    N = len(dates)
    syms = sorted(data)
    S = len(syms)
    R = np.full((S, N), np.nan)
    for si, sym in enumerate(syms):
        o = data[sym]
        pts = [(di[d], c) for d, c in zip(o["d"], o["c"]) if d in di and c]
        if len(pts) < 260:
            continue
        pos = np.array([p for p, _ in pts])
        c = np.array([x for _, x in pts], float)
        r = np.zeros(N)
        r[:] = np.nan
        full = np.full(N, np.nan)
        full[pos] = c
        # forward-fill gaps inside the stock's life (no trade that day = 0% return)
        first, last = pos[0], pos[-1]
        for t in range(first + 1, last + 1):
            if np.isnan(full[t]):
                full[t] = full[t - 1]
        rr = full[first + 1:last + 1] / full[first:last] - 1
        rr[np.abs(rr) > 0.40] = 0.0                   # split / bad tick
        r[first] = 0.0
        r[first + 1:last + 1] = rr
        R[si] = r
    P = np.where(np.isnan(R), np.nan, np.cumprod(1 + np.nan_to_num(R), axis=1))
    nc = np.array(nifty["c"], float)
    nr = np.concatenate([[0.0], nc[1:] / nc[:-1] - 1])
    return dates, syms, P, R, nc, nr


def month_starts(dates: list) -> list:
    return [i for i in range(1, len(dates)) if dates[i][:7] != dates[i - 1][:7]]


def scores(t: int, P, R, nr, nc) -> dict:
    """Each rule's score for every stock at day t (higher = buy). Uses data up to t only."""
    S = P.shape[0]
    hist = ~np.isnan(P[:, t - 252]) & ~np.isnan(P[:, t])
    import warnings
    with np.errstate(invalid="ignore", divide="ignore"), warnings.catch_warnings():
        warnings.simplefilter("ignore", RuntimeWarning)
        win = R[:, t - 251:t + 1]
        vol = np.nanstd(win, axis=1) * math.sqrt(252)
        m12_1 = P[:, t - 21] / P[:, t - 252] - 1
        m12 = P[:, t] / P[:, t - 252] - 1
        m6 = P[:, t] / P[:, t - 126] - 1
        mom_nse = (_z(m12 / vol) + _z(m6 / vol)) / 2
        x = nr[t - 251:t + 1]
        xm = x - x.mean()
        wm = np.nan_to_num(win) - np.nanmean(win, axis=1, keepdims=True)
        beta = (wm @ xm) / (xm @ xm)
        # residual momentum over t-252 .. t-21 (skip the last month)
        x2 = nr[t - 251:t - 20]
        w2 = np.nan_to_num(R[:, t - 251:t - 20])
        b2 = ((w2 - w2.mean(axis=1, keepdims=True)) @ (x2 - x2.mean())) / ((x2 - x2.mean()) @ (x2 - x2.mean()))
        res = w2 - np.outer(b2, x2)                   # what is left after the Nifty's move (alpha + noise)
        noise = (res - res.mean(axis=1, keepdims=True)).std(axis=1)
        resid = res.sum(axis=1) / (noise * math.sqrt(res.shape[1]))
        hi = P[:, t] / np.nanmax(P[:, t - 251:t + 1], axis=1)
        lt = (P[:, t - 252] / P[:, t - 756] - 1) if t >= 756 else np.full(S, np.nan)
    up = nc[t] > np.mean(nc[t - 199:t + 1])
    ml = (_z(mom_nse) + _z(-vol)) / 2
    out = {"mom12_1": m12_1, "mom_nse": mom_nse, "resid_mom": resid, "hi52": hi, "lowvol": -vol, "lowbeta": -beta,
           "mom_lowvol": ml, "mom_trend": mom_nse if up else -vol, "ltrev": -lt}
    elig = hist & (vol > 0)
    return {k: np.where(elig & ~np.isnan(v), v, np.nan) for k, v in out.items()}, elig, vol


def pick(sc, n=TOP):
    ok = np.where(~np.isnan(sc))[0]
    if len(ok) < 100:
        return []
    return list(ok[np.argsort(-sc[ok], kind="stable")[:n]])


def t_stat(x):
    x = np.asarray([v for v in x if v == v], float)
    if len(x) < 3 or x.std(ddof=1) == 0:
        return (float(x.mean()) if len(x) else None), None, len(x)
    return float(x.mean()), float(x.mean() / (x.std(ddof=1) / math.sqrt(len(x)))), len(x)


def p_one(t):
    return 1.0 if t is None else 0.5 * math.erfc(t / math.sqrt(2))


def stats(rows):
    """rows: list of dicts with ex, net, port, nifty, ew. Monthly figures."""
    if not rows:
        return {"months": 0}
    ex = [r["ex"] for r in rows]
    nv = [r["net"] for r in rows]
    m_ex, t_ex, n = t_stat(ex)
    m_nv, t_nv, _ = t_stat(nv)
    pn = np.array([r["port"] - r["cost"] for r in rows])
    nf = np.array([r["nifty"] for r in rows])
    yrs = n / 12.0
    eq = np.cumprod(1 + pn)
    dd = float((eq / np.maximum.accumulate(eq) - 1).min())
    ny = np.cumprod(1 + nf)
    ndd = float((ny / np.maximum.accumulate(ny) - 1).min())
    beta = float(np.cov(pn, nf)[0, 1] / np.var(nf, ddof=1)) if n > 2 and np.var(nf) > 0 else None
    sh = float(pn.mean() / pn.std(ddof=1) * math.sqrt(12)) if n > 2 and pn.std() > 0 else None
    rd = lambda v, k=5: None if v is None else round(v, k)
    return {"months": n, "from": rows[0]["d"], "to": rows[-1]["d"], "ex": rd(m_ex), "t_ex": rd(t_ex, 2), "net": rd(m_nv),
            "t_net": rd(t_nv, 2), "win_net": round(float(np.mean(np.array(nv) > 0)), 3),
            "cagr": rd(float(eq[-1] ** (1 / yrs) - 1), 4) if yrs > 0 else None,
            "nifty_cagr": rd(float(ny[-1] ** (1 / yrs) - 1), 4) if yrs > 0 else None,
            "maxdd": rd(dd, 4), "nifty_maxdd": rd(ndd, 4), "sharpe": rd(sh, 2), "beta": rd(beta, 2),
            "turnover": rd(float(np.mean([r["turn"] for r in rows])), 3)}


def holm(pvals: dict, K: int | None = None) -> set:
    K = K or len(pvals)
    passed = set()
    for j, (k, p) in enumerate(sorted(pvals.items(), key=lambda x: x[1])):
        if p <= ALPHA / (K - j):
            passed.add(k)
        else:
            break
    return passed


def run(data: dict, nifty: dict, asof: str | None = None) -> dict:
    dates, syms, P, R, nc, nr = panel(data, nifty)
    N = len(dates)
    cut = (dt.date.fromisoformat(dates[-1]) - dt.timedelta(days=int(365 * OOS_YEARS))).isoformat()
    ms = [i for i in month_starts(dates) if i >= 252]
    rows = {k: [] for k in NAMES}
    prev = {k: set() for k in NAMES}
    for a, b in zip(ms, ms[1:]):
        sc, elig, _ = scores(a, P, R, nr, nc)
        fwd = P[:, b] / P[:, a] - 1
        okf = elig & ~np.isnan(fwd)
        if okf.sum() < 100:
            continue
        ew = float(np.mean(fwd[okf]))
        nif = float(nc[b] / nc[a] - 1)
        for k in NAMES:
            pk = [i for i in pick(sc[k]) if okf[i]]
            if len(pk) < 10:
                continue
            port = float(np.mean(fwd[pk]))
            new = set(pk)
            turn = 0.5 if not prev[k] else len(new - prev[k]) / len(new)
            cost = turn * COST_RT
            prev[k] = new
            rows[k].append({"d": dates[a], "e": dates[b], "port": port, "ew": ew, "nifty": nif, "cost": cost,
                            "turn": turn, "ex": port - ew, "net": port - cost - nif,
                            "picks": [syms[i] for i in pk]})
    res = {}
    for k in NAMES:
        ins = [r for r in rows[k] if r["d"] < cut]
        oos = [r for r in rows[k] if r["d"] >= cut]
        res[k] = {"name": NAMES[k], "in": stats(ins), "out": stats(oos), "all": stats(rows[k])}
    p = {k: p_one(res[k]["out"].get("t_ex")) for k in NAMES}
    fam, strict = holm(p), holm(p, len(NAMES) + PRIOR_TESTS)
    for k, r in res.items():
        i_, o_ = r["in"], r["out"]
        r["p_out"] = round(p[k], 5)
        r["holm"], r["strict"] = k in fam, k in strict
        keep = (o_.get("months", 0) >= 30 and (i_.get("ex") or 0) > 0 and (i_.get("t_ex") or 0) >= 2
                and (o_.get("ex") or 0) > 0 and r["holm"] and (o_.get("net") or 0) > 0)
        lean = (not keep and (i_.get("ex") or 0) > 0 and (i_.get("t_ex") or 0) >= 2 and (o_.get("ex") or 0) > 0
                and (i_.get("net") or 0) > 0 and (o_.get("net") or 0) > 0)
        r["verdict"] = "keep" if keep else "leaning" if lean else "drop"
    # today's portfolios (formed on the last session, for the live record and the terminal)
    t = N - 1
    sc, elig, vol = scores(t, P, R, nr, nc)
    per = CAPITAL / TOP
    today = {}
    for k in NAMES:
        out = []
        for i in pick(sc[k]):
            o = data[syms[i]]
            px = float([c for c in o["c"] if c][-1])
            risk = min(MAX_LOSS, per * STOP)
            qty = int(min(per, risk / STOP) // px) if px > 0 else 0
            out.append({"sym": syms[i], "px": round(px, 2), "qty": qty, "stop": round(px * (1 - STOP), 2),
                        "vol": round(float(vol[i]), 3), "score": round(float(sc[k][i]), 3)})
        today[k] = out
    hist = {k: [{kk: (round(v, 5) if isinstance(v, float) else v) for kk, v in r.items()} for r in rows[k]] for k in NAMES}
    return {"asof": asof or dates[-1], "from": dates[0], "cutoff": cut, "top": TOP, "cost_rt": COST_RT,
            "stocks": int((~np.isnan(P[:, -1])).sum()), "tested": len(NAMES), "prior_tests": PRIOR_TESTS,
            "keep": [k for k in NAMES if res[k]["verdict"] == "keep"],
            "leaning": [k for k in NAMES if res[k]["verdict"] == "leaning"],
            "rules": res, "untested": UNTESTED, "today": today, "history": hist,
            "sizing": {"capital": CAPITAL, "names": TOP, "per_name": round(per), "stop_pct": STOP,
                       "max_loss_per_name": round(per * STOP), "max_loss_rule": MAX_LOSS},
            "method": __doc__.split("Pre-registered rules")[1].split("Research software")[0].strip()}


# ---------- live record: each month's picks, settled a month later ----------
def update_record(rec: dict, lab: dict, data: dict, nifty: dict) -> dict:
    """rec = {"months": [{d, rule, picks:[{sym, px}], nifty_px, settled...}]}. Adds this month's picks once (on the
    first run of a new month) and settles any open month whose next month has begun."""
    rec = rec or {"months": []}
    dates, nc = nifty["d"], nifty["c"]
    last = dates[-1]
    mon = last[:7]
    closes = {s: dict(zip(o["d"], o["c"])) for s, o in data.items()}
    have = {(m["d"][:7], m["rule"]) for m in rec["months"]}
    # add picks only in the first 3 sessions of a month, like the back-test (formed on the month's first close),
    # so a run late in a month never books a 2-day "month"
    session = sum(1 for d in dates[-5:] if d[:7] == mon)
    for k in [] if session > 3 else (lab.get("keep") or []) + (lab.get("leaning") or []):
        if (mon, k) in have:
            continue
        rec["months"].append({"d": last, "rule": k, "grade": "keep" if k in lab.get("keep", []) else "leaning",
                              "nifty_px": float(nc[-1]),
                              "picks": [{"sym": x["sym"], "px": x["px"], "qty": x["qty"]} for x in lab["today"].get(k, [])]})
    nmap = dict(zip(dates, nc))
    for m in rec["months"]:
        if m.get("settled") or m["d"][:7] == mon:
            continue
        # settle at the first close of the following month
        nxt = next((d for d in dates if d[:7] > m["d"][:7]), None)
        if not nxt:
            continue
        rets, pnl = [], 0.0
        for x in m["picks"]:
            c = closes.get(x["sym"], {}).get(nxt)
            if c and x["px"]:
                r = c / x["px"] - 1
                if abs(r) < 0.6:
                    rets.append(r)
                    pnl += x["qty"] * (c - x["px"])
        if not rets:
            continue
        port = float(np.mean(rets))
        nif = nmap[nxt] / m["nifty_px"] - 1
        m.update({"settled": nxt, "port": round(port, 5), "nifty": round(nif, 5),
                  "net": round(port - COST_RT - nif, 5), "pnl_rs": round(pnl - COST_RT * CAPITAL, 0)})
    rec["asof"] = last
    return rec


def render(lab: dict, rec: dict) -> list:
    pc = lambda v, d=2: "n/a" if v is None else f"{v * 100:+.{d}f}%"
    L = ["## Stock-pick factors (monthly portfolios of 30, net of charges)\n",
         f"Back-test {lab['from']} to {lab['asof']} on {lab['stocks']} stocks; out of sample from {lab['cutoff']}. "
         f"Charges {lab['cost_rt'] * 100:.2f}% per name replaced. Kept: {', '.join(lab['keep']) or 'none'}. "
         f"Leaning (watch, not proven): {', '.join(lab['leaning']) or 'none'}.\n",
         "| Rule | Verdict | In-sample vs avg stock /month (t) | Out-of-sample vs avg stock (t) | OOS net vs Nifty /month | OOS a year | Nifty a year | OOS worst fall | Turnover |",
         "|---|---|---|---|---|---|---|---|---|"]
    for k, r in lab["rules"].items():
        i_, o_ = r["in"], r["out"]
        L.append(f"| {r['name']} | {r['verdict'].upper()}{' (Holm)' if r['holm'] else ''} | {pc(i_.get('ex'))} ({i_.get('t_ex')}) | "
                 f"{pc(o_.get('ex'))} ({o_.get('t_ex')}) | {pc(o_.get('net'))} | {pc(o_.get('cagr'), 1)} | {pc(o_.get('nifty_cagr'), 1)} | "
                 f"{pc(o_.get('maxdd'), 0)} | {(o_.get('turnover') or 0) * 100:.0f}% |")
    L.append("")
    for k, v in lab.get("untested", {}).items():
        L.append(f"- Not tested: {v}.")
    L.append("")
    ms = (rec or {}).get("months", [])
    if ms:
        L += ["### Factor picks, live record\n", "| Formed | Rule | Names | Settled | Portfolio | Nifty | Net vs Nifty | P&L (Rs) |", "|---|---|---|---|---|---|---|---|"]
        for m in ms[-24:]:
            L.append(f"| {m['d']} | {m['rule']} ({m['grade']}) | {len(m['picks'])} | {m.get('settled') or 'open'} | "
                     f"{pc(m.get('port'))} | {pc(m.get('nifty'))} | {pc(m.get('net'))} | {m.get('pnl_rs', '')} |")
        L.append("")
    return L
