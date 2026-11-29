"""The built-in engine: a vectorised pandas back-test of the rule strategies in strategies.py."""
from __future__ import annotations

from ..strategies import STRATEGIES
from .base import BacktestRequest
from .metrics import run_positions


class NativeEngine:
    name = "native"
    description = "Built-in vectorised back-tester for the rule strategies (fast, no extra installs)."

    def available(self):
        return True, "ok"

    def run(self, df, req: BacktestRequest, cost: float) -> dict:
        name = req.strategy or "sma_cross"
        if name not in STRATEGIES:
            raise ValueError(f"unknown strategy {name!r}; pick one of {sorted(STRATEGIES)}")
        pos = STRATEGIES[name](df, **req.params)
        return run_positions(df, pos, req.capital, cost)
