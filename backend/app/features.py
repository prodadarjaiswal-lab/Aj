"""Alpha factors, in the style of Stefan Jansen's "Machine Learning for Algorithmic Trading"
(stefan-jansen/machine-learning-for-trading). The book's notebooks are the reference; nothing is copied from
them. Chapter pointers:
  ch. 4  momentum, volatility, volume and price-range factors
  ch. 12 the gradient-boosting model that the ml and qlib engines train on these
All factors at row t use data up to and including the close of t only.
"""
from __future__ import annotations

import numpy as np
import pandas as pd


def rsi(close: pd.Series, n: int = 14) -> pd.Series:
    d = close.diff()
    up = d.clip(lower=0).ewm(alpha=1 / n, adjust=False).mean()
    dn = (-d.clip(upper=0)).ewm(alpha=1 / n, adjust=False).mean()
    return 100 - 100 / (1 + up / dn.replace(0, np.nan))


def atr(df: pd.DataFrame, n: int = 14) -> pd.Series:
    pc = df["close"].shift()
    tr = pd.concat([df["high"] - df["low"], (df["high"] - pc).abs(), (df["low"] - pc).abs()], axis=1).max(axis=1)
    return tr.rolling(n).mean()


def factors(df: pd.DataFrame) -> pd.DataFrame:
    c, v = df["close"], df["volume"]
    r = np.log(c).diff()
    f = pd.DataFrame(index=df.index)
    for n in (1, 5, 10, 21, 63, 126):  # ch. 4 momentum at several look-backs
        f[f"ret_{n}"] = c.pct_change(n)
    f["mom_12_1"] = c.shift(21) / c.shift(252) - 1  # 12-month momentum skipping the last month
    for n in (10, 21, 63):
        f[f"vol_{n}"] = r.rolling(n).std() * np.sqrt(252)
    f["rsi_14"] = rsi(c)
    f["natr_14"] = atr(df) / c
    for n in (20, 50, 200):
        f[f"dist_sma_{n}"] = c / c.rolling(n).mean() - 1
    m, s = c.rolling(20).mean(), c.rolling(20).std()
    f["bb_pos"] = (c - m) / (2 * s)
    f["vol_ratio_50"] = v / v.rolling(50).mean()
    f["hi52_dist"] = c / c.rolling(252).max() - 1
    f["range_pos"] = (c - df["low"]) / (df["high"] - df["low"]).replace(0, np.nan)
    f["macd"] = (c.ewm(span=12).mean() - c.ewm(span=26).mean()) / c
    return f.replace([np.inf, -np.inf], np.nan)


def forward_return(close: pd.Series, horizon: int = 5) -> pd.Series:
    return close.shift(-horizon) / close - 1
