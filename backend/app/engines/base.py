"""What every engine gets and returns.

An engine takes a BacktestRequest plus the price DataFrame and returns the dict that metrics.run_positions
builds (equity, benchmark, returns, position, trades, metrics), optionally with an "extra" dict of
engine-specific details. Engines whose library is not installed report why from available().
"""
from __future__ import annotations

import importlib.util
from typing import Any, Protocol

import pandas as pd
from pydantic import BaseModel, Field


class BacktestRequest(BaseModel):
    symbol: str = Field(..., examples=["RELIANCE"])
    engine: str = Field("native", description="native, ml, qlib, finrl or lean (see GET /engines)")
    strategy: str | None = Field("sma_cross", description="rule strategy for native and lean (see GET /strategies)")
    params: dict[str, Any] = Field(default_factory=dict, description="strategy or engine parameters")
    provider: str | None = Field(None, description="yfinance, openbb, csv or synthetic")
    exchange: str = "NSE"
    start: str | None = "2015-01-01"
    end: str | None = None
    capital: float = 100_000.0
    cost_round_trip: float | None = Field(None, description="defaults to the desk's 0.25% round trip")


class Engine(Protocol):
    name: str
    description: str

    def available(self) -> tuple[bool, str]: ...

    def run(self, df: pd.DataFrame, req: BacktestRequest, cost: float) -> dict: ...


PIP_NAME = {"qlib": "pyqlib", "stable_baselines3": "stable-baselines3"}


def has(*modules: str) -> tuple[bool, str]:
    missing = [PIP_NAME.get(m, m) for m in modules if importlib.util.find_spec(m) is None]
    return (not missing, "ok" if not missing else f"pip install {' '.join(missing)} (see requirements-engines.txt)")
