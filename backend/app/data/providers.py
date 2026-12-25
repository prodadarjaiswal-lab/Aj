"""Market data. Every provider returns the same shape: a DataFrame indexed by date with
open, high, low, close, volume columns (floats), oldest first.

Providers
  yfinance   free Yahoo data. NSE symbols get ".NS" added (RELIANCE -> RELIANCE.NS); use ^NSEI for Nifty 50.
  openbb     OpenBB Platform (OpenBB-finance/OpenBB) with its yfinance provider; swap the provider for any
             other OpenBB data source you have a key for.
  csv        a file at .cache/prices/<SYMBOL>.csv with date,open,high,low,close,volume (e.g. exported from Dhan).
  synthetic  a random walk with a fixed seed. Works offline; for demos and tests only, never for decisions.
"""
from __future__ import annotations

import hashlib
from datetime import date

import numpy as np
import pandas as pd

from .. import config

COLS = ["open", "high", "low", "close", "volume"]
PROVIDERS = ("yfinance", "openbb", "csv", "synthetic")


class DataError(RuntimeError):
    pass


def yahoo_symbol(symbol: str, exchange: str = "NSE") -> str:
    s = symbol.strip().upper()
    if s.startswith("^") or "." in s or "=" in s or "-" in s:
        return s
    return {"NSE": s + ".NS", "BSE": s + ".BO"}.get(exchange.upper(), s)


def _clean(df: pd.DataFrame) -> pd.DataFrame:
    if isinstance(df.columns, pd.MultiIndex):  # yfinance can return (field, ticker) columns
        df.columns = df.columns.get_level_values(0)
    df = df.rename(columns=str.lower)
    if "date" in df.columns:
        df = df.set_index("date")
    df.index = pd.to_datetime(df.index).tz_localize(None).normalize()
    missing = [c for c in COLS if c not in df.columns]
    if missing:
        raise DataError(f"price data is missing columns {missing}")
    df = df[COLS].astype(float).dropna(subset=["close"])
    df = df[~df.index.duplicated(keep="last")].sort_index()
    if df.empty:
        raise DataError("no price rows returned")
    return df


def _yfinance(symbol, start, end, exchange):
    import yfinance as yf

    df = yf.download(yahoo_symbol(symbol, exchange), start=start, end=end, auto_adjust=True, progress=False)
    if df is None or df.empty:
        raise DataError(f"yfinance returned nothing for {yahoo_symbol(symbol, exchange)}")
    return df


def _openbb(symbol, start, end, exchange):
    try:
        from openbb import obb
    except ImportError as e:  # pragma: no cover - optional dependency
        raise DataError("OpenBB is not installed: pip install openbb openbb-yfinance") from e
    res = obb.equity.price.historical(yahoo_symbol(symbol, exchange), start_date=start, end_date=end, provider="yfinance")
    return res.to_df()


def _csv(symbol, start, end, exchange):
    p = config.CACHE_DIR / "prices" / f"{symbol.upper()}.csv"
    if not p.exists():
        raise DataError(f"no CSV at {p}")
    return pd.read_csv(p)


def _synthetic(symbol, start, end, exchange):
    idx = pd.bdate_range(start or "2015-01-01", end or date.today())
    seed = int(hashlib.sha1(symbol.upper().encode()).hexdigest()[:8], 16)
    rng = np.random.default_rng(seed)
    # Regime-switching random walk so trend and mean-reversion strategies both have something to do.
    drift = np.repeat(rng.normal(0.0004, 0.0012, len(idx) // 120 + 1), 120)[: len(idx)]
    r = drift + rng.standard_t(4, len(idx)) * 0.011
    close = 100 * np.exp(np.cumsum(r))
    open_ = close * np.exp(rng.normal(0, 0.004, len(idx)))
    hi = np.maximum(open_, close) * np.exp(np.abs(rng.normal(0, 0.006, len(idx))))
    lo = np.minimum(open_, close) * np.exp(-np.abs(rng.normal(0, 0.006, len(idx))))
    vol = rng.lognormal(13, 0.5, len(idx)) * (1 + 5 * np.abs(r))
    return pd.DataFrame({"open": open_, "high": hi, "low": lo, "close": close, "volume": vol}, index=idx)


_FETCH = {"yfinance": _yfinance, "openbb": _openbb, "csv": _csv, "synthetic": _synthetic}


def get_prices(symbol: str, start: str | None = None, end: str | None = None, provider: str | None = None,
               exchange: str = "NSE", use_cache: bool = True) -> pd.DataFrame:
    provider = provider or config.DEFAULT_PROVIDER
    if provider not in _FETCH:
        raise DataError(f"unknown provider {provider!r}; pick one of {PROVIDERS}")
    key = hashlib.sha1(f"{provider}|{symbol}|{start}|{end}|{exchange}".encode()).hexdigest()[:16]
    cache = config.CACHE_DIR / "prices" / "cache" / f"{key}.pkl"
    cacheable = use_cache and provider in ("yfinance", "openbb") and end is not None and end < str(date.today())
    if cacheable and cache.exists():
        return pd.read_pickle(cache)
    try:
        df = _clean(_FETCH[provider](symbol, start, end, exchange))
    except DataError:
        raise
    except Exception as e:  # network errors, bad symbols, etc.
        raise DataError(f"{provider} failed for {symbol}: {e}") from e
    if start:
        df = df[df.index >= pd.Timestamp(start)]
    if end:
        df = df[df.index <= pd.Timestamp(end)]
    if cacheable:
        cache.parent.mkdir(parents=True, exist_ok=True)
        df.to_pickle(cache)
    return df
