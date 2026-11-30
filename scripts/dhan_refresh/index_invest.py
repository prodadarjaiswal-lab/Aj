"""How to invest in an index, ranked by downside (ADARSH 29 Nov 2026).

For each NSE index, back-tests a few plain ways to hold it on daily closes and reports the downside first:
max drawdown, worst month, monthly skew and the average of the worst 5% of months, then CAGR and hit rate.
The pick is the best return per unit of drawdown (Calmar) over the whole history that ALSO lost less than
buy-and-hold in the last three years, so a rule that only worked long ago is not picked.

Strategies (signal on today's close, acted on the next session, 0.10% cost on every change in exposure,
cash earns a liquid-fund rate):
  bh      buy and hold
  sip     monthly SIP (same index; shown for the investor's own loss, not ranked)
  trend   hold only above the 200-day average, else cash
  vt      volatility target: exposure = 15% / last 20-day volatility, capped at 100%
  gold    50% index + 50% gold (GOLDBEES), rebalanced monthly
  tgold   index above the 200-day average, gold below it

Writes docs/index-invest.json. Runs inside market_view.run() on Dhan closes from 2010 (no new schedule);
`python index_invest.py` rebuilds it from the 3-year closes in docs/terminal/markets.json when Dhan is not at hand.
Constituents come from NSE's index lists (cached in data/index-members.json), else from NSE industry in the
Nifty 500 list.
"""
from __future__ import annotations

import csv
import datetime as dt
import io
import json
import math
import sys
from pathlib import Path

RF = 0.065            # liquid fund / overnight, per year
COST = 0.001          # per unit change in exposure
VT = 0.15
ETF = {"Nifty 50": "NIFTYBEES", "Nifty Bank": "BANKBEES", "Nifty IT": "ITBEES", "Nifty PSU Bank": "PSUBNKBEES",
       "Nifty Next 50": "JUNIORBEES"}
NAMES = {"bh": "Buy and hold", "sip": "Monthly SIP", "trend": "Hold above 200-day, else cash",
         "vt": "Volatility target 15%", "gold": "50% index + 50% gold", "tgold": "Above 200-day index, else gold"}
DESC = {"bh": "Buy once and keep.",
        "sip": "Same amount on the first session of every month. Loss shown against money put in.",
        "trend": "Own the index only while it closes above its 200-day average; otherwise sit in a liquid fund.",
        "vt": "Own less when the index is jumpy: exposure = 15% ÷ its last 20-day volatility, at most 100%, rest in a liquid fund.",
        "gold": "Half in the index, half in GOLDBEES, back to 50/50 on the first session of each month.",
        "tgold": "Own the index above its 200-day average; switch to GOLDBEES below it."}
NSE_LIST = {"Nifty 50": "ind_nifty50list", "Nifty Bank": "ind_niftybanklist", "Nifty IT": "ind_niftyitlist",
            "Nifty FMCG": "ind_niftyfmcglist", "Nifty Pharma": "ind_niftypharmalist", "Nifty Auto": "ind_niftyautolist",
            "Nifty Metal": "ind_niftymetallist", "Nifty Energy": "ind_niftyenergylist", "Nifty PSU Bank": "ind_niftypsubanklist",
            "Nifty Realty": "ind_niftyrealtylist", "Nifty Midcap 100": "ind_niftymidcap100list",
            "Nifty Financial Services": "ind_niftyfinancelist", "Nifty Media": "ind_niftymedialist",
            "Nifty Infrastructure": "ind_niftyinfralist", "Nifty Next 50": "ind_niftynext50list",
            "Nifty Private Bank": "ind_nifty_privatebanklist", "Nifty Smallcap 100": "ind_niftysmallcap100list"}
HOSTS = ("https://nsearchives.nseindia.com/content/indices/", "https://archives.nseindia.com/content/indices/",
         "https://www.niftyindices.com/IndexConstituent/")
UA = {"User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36"}
INDUSTRY = {"Nifty IT": ["Information Technology"], "Nifty FMCG": ["Fast Moving Consumer Goods"], "Nifty Pharma": ["Healthcare"],
            "Nifty Auto": ["Automobile and Auto Components"], "Nifty Metal": ["Metals & Mining"],
            "Nifty Energy": ["Oil Gas & Consumable Fuels", "Power"], "Nifty Realty": ["Realty"],
            "Nifty Media": ["Media Entertainment & Publication"], "Nifty Financial Services": ["Financial Services"],
            "Nifty Infrastructure": ["Construction", "Construction Materials", "Power", "Telecommunication"]}
SKIP = {"India VIX"}


# ---------------------------------------------------------------- back-test
def _sma(c, n, i):
    return sum(c[i - n + 1:i + 1]) / n if i >= n - 1 else None


def _vol(c, n, i):
    if i < n:
        return None
    r = [math.log(c[k] / c[k - 1]) for k in range(i - n + 1, i + 1)]
    m = sum(r) / n
    return math.sqrt(sum((x - m) ** 2 for x in r) / (n - 1)) * math.sqrt(252)


def _align(a: dict, b: dict | None):
    if not b:
        return a["d"], a["c"], None
    m = dict(zip(b["d"], b["c"]))
    d, c, g, last = [], [], [], None
    for di, ci in zip(a["d"], a["c"]):
        last = m.get(di, last)
        if last is not None and ci:
            d.append(di); c.append(ci); g.append(last)
    return d, c, g


def curves(d, c, g=None) -> dict:
    """Equity curves (start 1.0) for every strategy that the data allows, plus today's exposure."""
    n = len(c)
    rf = RF / 252
    out, today = {}, {}

    def run(expo):                                 # expo(i) -> (w_index, w_gold) chosen on close i for session i+1
        v, w_prev, eq = 1.0, (0.0, 0.0), [1.0]
        for i in range(n - 1):
            w = expo(i)
            turn = abs(w[0] - w_prev[0]) + abs(w[1] - w_prev[1])
            ri = c[i + 1] / c[i] - 1
            rg = (g[i + 1] / g[i] - 1) if g else 0.0
            v *= 1 + w[0] * ri + w[1] * rg + (1 - w[0] - w[1]) * rf - turn * COST
            w_prev = w
            eq.append(v)
        return eq, expo(n - 1)

    out["bh"], today["bh"] = run(lambda i: (1.0, 0.0))
    def trend(i):
        s = _sma(c, 200, i)
        return (1.0, 0.0) if s is None or c[i] > s else (0.0, 0.0)
    out["trend"], today["trend"] = run(trend)
    out["vt"], today["vt"] = run(lambda i: (min(1.0, VT / v), 0.0) if (v := _vol(c, 20, i)) else (1.0, 0.0))
    if g:
        st = {"w": (0.5, 0.5)}

        def g5050(i):                              # drift between month starts, reset to 50/50 at a new month
            if i == 0 or d[i][:7] != d[i - 1][:7]:
                st["w"] = (0.5, 0.5)
            else:
                a, b = st["w"]
                ra, rb = c[i] / c[i - 1], g[i] / g[i - 1]
                tot = a * ra + b * rb
                st["w"] = (a * ra / tot, b * rb / tot)
            return st["w"]
        out["gold"], today["gold"] = run(g5050)
        out["tgold"], today["tgold"] = run(lambda i: (1.0, 0.0) if not _sma(c, 200, i) or c[i] > _sma(c, 200, i) else (0.0, 1.0))
    return {"eq": out, "today": today}


def metrics(d, eq, since: str | None = None) -> dict | None:
    i0 = 0
    if since:
        i0 = next((i for i, x in enumerate(d) if x >= since), None)
        if i0 is None:
            return None
    dd, e = d[i0:], [x / eq[i0] for x in eq[i0:]]
    if len(e) < 120:
        return None
    yrs = (dt.date.fromisoformat(dd[-1]) - dt.date.fromisoformat(dd[0])).days / 365.25
    cagr = e[-1] ** (1 / yrs) - 1 if yrs > 0 else None
    lr = [math.log(e[k] / e[k - 1]) for k in range(1, len(e))]
    mu = sum(lr) / len(lr)
    vol = math.sqrt(sum((x - mu) ** 2 for x in lr) / (len(lr) - 1)) * math.sqrt(252)
    peak, mdd = e[0], 0.0
    for x in e:
        peak = max(peak, x)
        mdd = min(mdd, x / peak - 1)
    me = {}
    for di, x in zip(dd, e):
        me[di[:7]] = x
    mv = [e[0]] + list(me.values())
    mr = [mv[k] / mv[k - 1] - 1 for k in range(1, len(mv))]
    m = sum(mr) / len(mr)
    sd = math.sqrt(sum((x - m) ** 2 for x in mr) / max(1, len(mr) - 1)) or 1e-9
    skew = sum(((x - m) / sd) ** 3 for x in mr) / len(mr)
    worst = sorted(mr)
    k = max(1, round(len(mr) * 0.05))
    return {"from": dd[0], "years": round(yrs, 1), "cagr": cagr, "vol": vol, "mdd": mdd, "worst_m": worst[0],
            "cvar5": sum(worst[:k]) / k, "skew": skew, "hit": sum(1 for x in mr if x > 0) / len(mr), "months": len(mr),
            "calmar": (cagr / -mdd) if cagr is not None and mdd < 0 else None}


def sip(d, c) -> dict | None:
    """Rs 1 on the first session of each month; XIRR and the worst loss against money put in."""
    if len(c) < 250:
        return None
    units, put, flows, worst = 0.0, 0.0, [], 0.0
    for i in range(len(c)):
        if i == 0 or d[i][:7] != d[i - 1][:7]:
            units += 1 / c[i]; put += 1
            flows.append((d[i], -1.0))
        worst = min(worst, units * c[i] / put - 1)
    val = units * c[-1]
    flows.append((d[-1], val))
    t0 = dt.date.fromisoformat(flows[0][0])

    def npv(r):
        return sum(f / (1 + r) ** ((dt.date.fromisoformat(x) - t0).days / 365.25) for x, f in flows)
    lo, hi = -0.9, 3.0
    for _ in range(100):
        mid = (lo + hi) / 2
        if npv(mid) > 0:
            lo = mid
        else:
            hi = mid
    return {"xirr": (lo + hi) / 2, "worst_vs_put": worst, "now_vs_put": val / put - 1, "months": int(put)}


def best(rows: list) -> tuple[str | None, str]:
    bh = next((r for r in rows if r["k"] == "bh"), None)
    if not bh or not bh["full"]:
        return None, "not enough history"
    b3 = (bh.get("last3") or {}).get("mdd")
    cand = [r for r in rows if r["k"] != "sip" and r["full"] and r["full"]["calmar"] is not None]
    cand.sort(key=lambda r: -r["full"]["calmar"])
    for r in cand:
        r3 = (r.get("last3") or {}).get("mdd")
        if r["k"] == "bh" or (b3 is None or r3 is None or r3 >= b3):
            why = ("best return per unit of drawdown over the whole history" +
                   ("" if r["k"] == "bh" else ", and it also fell less than buy-and-hold in the last 3 years"))
            return r["k"], why
    return "bh", "no rule beat buy-and-hold on both the whole history and the last 3 years"


def index_block(name, s, gold, capital, max_loss) -> dict | None:
    d, c, g = _align(s, gold)
    if len(c) < 260:
        return None
    cv = curves(d, c, g)
    since3 = (dt.date.fromisoformat(d[-1]) - dt.timedelta(days=3 * 365)).isoformat()
    rows = []
    for k, eq in cv["eq"].items():
        full = metrics(d, eq)
        w = cv["today"][k]
        rows.append({"k": k, "t": NAMES[k], "desc": DESC[k], "full": full, "last3": metrics(d, eq, since3) if full and full["years"] > 4 else None,
                     "today": {"idx": round(w[0], 2), "gold": round(w[1], 2)}})
    sp = sip(d, c)
    if sp:
        rows.append({"k": "sip", "t": NAMES["sip"], "desc": DESC["sip"], "full": None, "last3": None, "sip": sp,
                     "today": {"idx": 1.0, "gold": 0.0}})
    order = ["bh", "sip", "trend", "vt", "gold", "tgold"]
    rows.sort(key=lambda r: order.index(r["k"]))
    bk, why = best(rows)
    yrs = (rows[0]["full"] or {}).get("years") or 0
    if yrs < 6:                                     # one market cycle is not enough to call a winner
        why = f"only {yrs} years of closes in this build; the nightly run re-tests every way on closes from 2010"
    for r in rows:                                  # rupees at the trading capital, and the worst month at that size
        f = r["full"]
        r["today"]["rs_idx"] = round(capital * r["today"]["idx"])
        r["today"]["rs_gold"] = round(capital * r["today"]["gold"])
        if f:
            r["worst_m_rs"] = round(capital * f["worst_m"])
            r["mdd_rs"] = round(capital * f["mdd"])
    return {"from": d[0], "to": d[-1], "years": yrs, "provisional": yrs < 6, "etf": ETF.get(name), "gold": bool(g), "rows": rows, "best": bk, "why": why,
            "max_loss": max_loss, "capital": capital}


def build(series: dict, gold: dict | None, capital=500000, max_loss=5000) -> dict:
    out = {"asof": None, "rf": RF, "cost": COST, "capital": capital, "max_loss": max_loss, "idx": {}}
    for name, s in series.items():
        if name in SKIP:
            continue
        try:
            b = index_block(name, s, gold, capital, max_loss)
        except Exception as e:
            print(f"  index_invest {name}: {e}")
            b = None
        if b:
            out["idx"][name] = b
            out["asof"] = max(out["asof"] or "", b["to"])
    return out


# ---------------------------------------------------------------- constituents
def _parse(text: str) -> list[str]:
    return [r["Symbol"].strip() for r in csv.DictReader(io.StringIO(text.lstrip("﻿"))) if (r.get("Symbol") or "").strip()]


def members(root: Path, fetch: bool = True) -> dict:
    cache = root / "data/index-members.json"
    try:
        have = json.loads(cache.read_text(encoding="utf-8"))
    except Exception:
        have = {}
    if fetch:
        import requests
        got = 0
        for name, f in NSE_LIST.items():
            for h in HOSTS:
                try:
                    syms = _parse(requests.get(h + f + ".csv", headers=UA, timeout=20).text)
                    if len(syms) >= 5:
                        have[name] = {"src": "NSE " + dt.date.today().isoformat(), "s": syms}
                        got += 1
                        break
                except Exception:
                    continue
        if got:
            cache.parent.mkdir(parents=True, exist_ok=True)
            cache.write_text(json.dumps(have, indent=0), encoding="utf-8")
        print(f"  index members: {got} lists from NSE, {len(have)} cached")
    try:                                            # fill the rest from NSE industry in the Nifty 500 list
        rows = list(csv.DictReader(io.StringIO((root / "data/nifty500.csv").read_text(encoding="utf-8").lstrip("﻿"))))
    except Exception:
        rows = []
    for name, inds in INDUSTRY.items():
        if name not in have and rows:
            have[name] = {"src": "industry", "s": [r["Symbol"] for r in rows if r.get("Industry") in inds]}
    if "Nifty Bank" not in have and rows:
        have["Nifty Bank"] = {"src": "industry", "s": [r["Symbol"] for r in rows if " Bank" in r.get("Company Name", "") and r.get("Industry") == "Financial Services"]}
    return have


def write(root: Path, series: dict, gold: dict | None, fetch_members: bool = True) -> str:
    try:
        cfg = json.loads((root / "config/trading.json").read_text(encoding="utf-8"))
        cap, ml = int(cfg.get("capital", 500000)), int(cfg.get("max_loss_per_trade", 5000))
    except Exception:
        cap, ml = 500000, 5000
    v = build(series, gold, cap, ml)
    mem = members(root, fetch_members)
    for name, b in v["idx"].items():
        m = mem.get(name)
        b["members"] = m["s"] if m else []
        b["members_src"] = m["src"] if m else "none"
    (root / "docs/index-invest.json").write_text(json.dumps(v, separators=(",", ":")), encoding="utf-8")
    picks = {k: b["best"] for k, b in v["idx"].items()}
    return f"index invest {v['asof']}: {len(v['idx'])} indices, picks {picks}"


def from_markets(root: Path) -> tuple[dict, dict | None]:
    """Fallback: 3-year closes from the terminal's markets board."""
    m = json.loads((root / "docs/terminal/markets.json").read_text(encoding="utf-8"))
    series = {x["k"]: x["hist"] for x in m["groups"].get("Indices", []) if x.get("hist")}
    gold = next((x["hist"] for x in m["groups"].get("ETFs", []) if x["k"] == "GOLDBEES" and x.get("hist")), None)
    return series, gold


def gold_series(dhan, scrip: str, start: dt.date, end: dt.date) -> dict | None:
    import refresh as R
    import terminal_bt as TB
    eq, _ = R.build_maps(scrip, ["GOLDBEES"], [])
    if "GOLDBEES" not in eq:
        return None
    s = TB.series(dhan.daily(eq["GOLDBEES"], "NSE_EQ", "EQUITY", start, end), R.IST)
    return s if len(s["c"]) > 300 else None


if __name__ == "__main__":
    root = Path(__file__).resolve().parents[2]
    s, g = from_markets(root)
    print(write(root, s, g, fetch_members="--no-fetch" not in sys.argv))
