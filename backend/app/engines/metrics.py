"""Turn a position series into a back-test: equity curve, trades and the usual metrics, charges included."""
from __future__ import annotations

import numpy as np
import pandas as pd

TRADING_DAYS = 252


def run_positions(df: pd.DataFrame, pos: pd.Series, capital: float, cost_round_trip: float) -> dict:
    """pos[t] is the position held from the close of t to the close of t+1 (decided with data up to t)."""
    c = df["close"]
    pos = pos.reindex(df.index).fillna(0.0).clip(-1, 1)
    ret = c.pct_change().fillna(0.0)
    held = pos.shift().fillna(0.0)
    turnover = pos.diff().abs().fillna(pos.abs())
    charges = turnover * cost_round_trip / 2
    strat = held * ret - charges
    equity = capital * (1 + strat).cumprod()
    bench = capital * (1 + ret).cumprod()
    trades = _trades(c, pos, cost_round_trip)
    return {"equity": equity, "benchmark": bench, "returns": strat, "position": pos, "trades": trades,
            "metrics": metrics(strat, equity, bench, pos, trades, capital)}


def from_equity(df: pd.DataFrame, equity: pd.Series, pos: pd.Series, capital: float, cost_round_trip: float) -> dict:
    """For engines that simulate their own fills (FinRL): score their equity curve with the same metrics."""
    equity = equity.reindex(df.index).ffill().fillna(capital)
    strat = equity.pct_change().fillna(equity.iloc[0] / capital - 1)
    bench = capital * (1 + df["close"].pct_change().fillna(0.0)).cumprod()
    pos = pos.reindex(df.index).ffill().fillna(0.0)
    trades = _trades(df["close"], pos, cost_round_trip)
    return {"equity": equity, "benchmark": bench, "returns": strat, "position": pos, "trades": trades,
            "metrics": metrics(strat, equity, bench, pos, trades, capital)}


def _trades(c: pd.Series, pos: pd.Series, cost: float) -> list[dict]:
    # A trade is a stretch in the market on one side; resizing within it (e.g. RL weights) is not a new trade.
    out, cur, entry_i = [], 0.0, None
    vals, idx = np.sign(pos.values), pos.index
    for i, p in enumerate(vals):
        if p != cur:
            if cur != 0 and entry_i is not None:
                out.append(_trade(c, idx, entry_i, i, cur, cost))
            cur, entry_i = p, (i if p != 0 else None)
    if cur != 0 and entry_i is not None:
        out.append({**_trade(c, idx, entry_i, len(vals) - 1, cur, cost), "open": True})
    return out


def _trade(c, idx, i, j, side, cost) -> dict:
    gross = (c.iloc[j] / c.iloc[i] - 1) * np.sign(side)
    return {"entry_date": str(idx[i].date()), "exit_date": str(idx[j].date()), "side": "long" if side > 0 else "short",
            "entry": round(float(c.iloc[i]), 4), "exit": round(float(c.iloc[j]), 4), "days": int(j - i),
            "ret": round(float(gross - cost), 5)}


def max_drawdown(equity: pd.Series) -> float:
    return float((equity / equity.cummax() - 1).min()) if len(equity) else 0.0


def metrics(strat: pd.Series, equity: pd.Series, bench: pd.Series, pos: pd.Series, trades: list, capital: float) -> dict:
    n = max(len(strat), 1)
    years = n / TRADING_DAYS
    final = float(equity.iloc[-1]) if len(equity) else capital
    sd = strat.std()
    down = strat[strat < 0].std()
    closed = [t for t in trades if not t.get("open")]
    wins = [t["ret"] for t in closed if t["ret"] > 0]
    losses = [t["ret"] for t in closed if t["ret"] <= 0]
    return {
        "start": str(equity.index[0].date()) if len(equity) else None,
        "end": str(equity.index[-1].date()) if len(equity) else None,
        "final_equity": round(final, 2),
        "total_return": round(final / capital - 1, 4),
        "cagr": round((final / capital) ** (1 / years) - 1, 4) if years > 0 and final > 0 else None,
        "ann_vol": round(float(sd * np.sqrt(TRADING_DAYS)), 4),
        "sharpe": round(float(strat.mean() / sd * np.sqrt(TRADING_DAYS)), 3) if sd > 0 else None,
        "sortino": round(float(strat.mean() / down * np.sqrt(TRADING_DAYS)), 3) if down and down > 0 else None,
        "max_drawdown": round(max_drawdown(equity), 4),
        "benchmark_return": round(float(bench.iloc[-1] / capital - 1), 4) if len(bench) else None,
        "benchmark_max_drawdown": round(max_drawdown(bench), 4),
        "exposure": round(float((pos != 0).mean()), 3),
        "trades": len(trades),
        "win_rate": round(len(wins) / len(closed), 3) if closed else None,
        "avg_win": round(float(np.mean(wins)), 4) if wins else None,
        "avg_loss": round(float(np.mean(losses)), 4) if losses else None,
        "profit_factor": round(sum(wins) / -sum(losses), 3) if losses and sum(losses) < 0 else None,
    }


def to_payload(res: dict, max_points: int = 600) -> dict:
    """JSON-friendly result with the curves thinned to at most `max_points` points for charts."""
    eq, bm = res["equity"], res["benchmark"]
    step = max(1, len(eq) // max_points)
    keep = list(range(0, len(eq), step)) + ([len(eq) - 1] if len(eq) and (len(eq) - 1) % step else [])
    return {
        "metrics": res["metrics"],
        "equity_curve": [{"date": str(eq.index[i].date()), "equity": round(float(eq.iloc[i]), 2),
                          "benchmark": round(float(bm.iloc[i]), 2)} for i in keep],
        "trades": res["trades"][-500:],
        **({"extra": res["extra"]} if res.get("extra") else {}),
    }
