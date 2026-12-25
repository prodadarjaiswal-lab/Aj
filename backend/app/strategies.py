"""Rule-based strategies. Each one looks at prices up to the close of day t and returns the position to hold
from that close to the next (1 = long, 0 = flat, -1 = short). The engine trades at the close, like the desk.

Add your own: write a function (df, **params) -> pd.Series and register it in STRATEGIES.
"""
from __future__ import annotations

from typing import Callable

import numpy as np
import pandas as pd

from .features import rsi


def sma_cross(df: pd.DataFrame, fast: int = 20, slow: int = 50, allow_short: bool = False) -> pd.Series:
    c = df["close"]
    up = c.rolling(fast).mean() > c.rolling(slow).mean()
    pos = up.astype(float) if not allow_short else np.where(up, 1.0, -1.0)
    pos = pd.Series(pos, index=df.index)
    pos[c.rolling(slow).mean().isna()] = 0.0
    return pos


def rsi_reversion(df: pd.DataFrame, period: int = 14, lower: float = 30, upper: float = 55) -> pd.Series:
    """Buy when RSI drops below `lower`, sell when it recovers above `upper`."""
    x = rsi(df["close"], period)
    sig = pd.Series(np.nan, index=df.index)
    sig[x < lower] = 1.0
    sig[x > upper] = 0.0
    return sig.ffill().fillna(0.0)


def donchian_breakout(df: pd.DataFrame, entry: int = 55, exit: int = 20) -> pd.Series:
    """Turtle-style: buy a close above the prior `entry`-day high, sell a close below the prior `exit`-day low.
    The desk's `don55` signal is the entry half of this."""
    c = df["close"]
    sig = pd.Series(np.nan, index=df.index)
    sig[c > df["high"].rolling(entry).max().shift()] = 1.0
    sig[c < df["low"].rolling(exit).min().shift()] = 0.0
    return sig.ffill().fillna(0.0)


def hi52_volume(df: pd.DataFrame, vol_mult: float = 1.5, hold: int = 21) -> pd.Series:
    """The desk's hi52v / hi52_vol signal: a new 52-week closing high on `vol_mult` x the 50-day average volume,
    held for `hold` sessions (the desk scores plans over 21)."""
    c, v = df["close"], df["volume"]
    fire = (c >= c.rolling(252).max()) & (v >= vol_mult * v.rolling(50).mean().shift())
    return fire.astype(float).rolling(hold, min_periods=1).max().fillna(0.0)


def bollinger_reversion(df: pd.DataFrame, n: int = 20, k: float = 2.0) -> pd.Series:
    c = df["close"]
    m, s = c.rolling(n).mean(), c.rolling(n).std()
    sig = pd.Series(np.nan, index=df.index)
    sig[c < m - k * s] = 1.0
    sig[c > m] = 0.0
    return sig.ffill().fillna(0.0)


def buy_and_hold(df: pd.DataFrame) -> pd.Series:
    return pd.Series(1.0, index=df.index)


STRATEGIES: dict[str, Callable[..., pd.Series]] = {
    "sma_cross": sma_cross,
    "rsi_reversion": rsi_reversion,
    "donchian_breakout": donchian_breakout,
    "hi52_volume": hi52_volume,
    "bollinger_reversion": bollinger_reversion,
    "buy_and_hold": buy_and_hold,
}


def describe() -> list[dict]:
    import inspect

    out = []
    for name, fn in STRATEGIES.items():
        params = {k: p.default for k, p in inspect.signature(fn).parameters.items() if k != "df"}
        out.append({"name": name, "params": params, "doc": (fn.__doc__ or "").strip().split("\n")[0]})
    return out
