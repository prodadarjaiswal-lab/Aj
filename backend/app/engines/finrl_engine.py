"""AI4Finance-Foundation/FinRL as a reinforcement-learning engine.

Uses FinRL's StockTradingEnv (gymnasium) and trains a stable-baselines3 agent (PPO by default, or A2C) on the
first part of the history, then lets it trade the rest without learning. The FinRL package's top-level
__init__ imports live-trading brokers (alpaca, exchange_calendars...), so the env module is loaded straight
from its file to keep the install light. Results vary with the random seed and training steps: RL on one
stock is a learning exercise, not an edge.
"""
from __future__ import annotations

import importlib.util
import sys

import numpy as np
import pandas as pd

from ..features import factors
from .base import BacktestRequest, has
from .metrics import from_equity

DEFAULTS = {"algo": "PPO", "timesteps": 20_000, "train_frac": 0.7, "hmax": 100, "seed": 7}
TECH = ["ret_5", "ret_21", "rsi_14", "dist_sma_50", "vol_21", "macd"]


def _env_class():
    spec = importlib.util.find_spec("finrl")
    if spec is None:
        raise RuntimeError("FinRL is not installed: pip install finrl stable-baselines3 gymnasium")
    path = spec.submodule_search_locations[0] + "/meta/env_stock_trading/env_stocktrading.py"
    name = "finrl_env_stocktrading"
    if name not in sys.modules:
        mspec = importlib.util.spec_from_file_location(name, path)
        mod = importlib.util.module_from_spec(mspec)
        sys.modules[name] = mod
        mspec.loader.exec_module(mod)
    return sys.modules[name].StockTradingEnv


def _frame(df: pd.DataFrame, symbol: str) -> pd.DataFrame:
    f = factors(df)[TECH]
    f["rsi_14"] = f["rsi_14"] / 100
    out = pd.concat([df[["open", "high", "low", "close", "volume"]], f], axis=1).dropna()
    out = out.reset_index(names="date")
    out["date"] = out["date"].dt.strftime("%Y-%m-%d")
    out["tic"] = symbol.upper()
    out.index = range(len(out))  # FinRL indexes rows by day number
    return out


class FinRLEngine:
    name = "finrl"
    description = "AI4Finance FinRL StockTradingEnv + stable-baselines3 PPO/A2C, trained then tested out of sample."

    def available(self):
        return has("finrl", "stable_baselines3", "gymnasium", "torch")

    def run(self, df, req: BacktestRequest, cost: float) -> dict:
        import stable_baselines3 as sb3

        p = {**DEFAULTS, **req.params}
        Env = _env_class()
        data = _frame(df, req.symbol)
        cut = int(len(data) * p["train_frac"])
        if cut < 300 or len(data) - cut < 60:
            raise ValueError("finrl engine needs about 3 years of history; use an earlier start date")

        def make(part: pd.DataFrame):
            part = part.copy()
            part.index = range(len(part))
            return Env(df=part, stock_dim=1, hmax=p["hmax"], initial_amount=req.capital, num_stock_shares=[0],
                       buy_cost_pct=[cost / 2], sell_cost_pct=[cost / 2], reward_scaling=1e-4,
                       state_space=1 + 2 + len(TECH), action_space=1, tech_indicator_list=TECH, print_verbosity=10**9)

        algo = getattr(sb3, p["algo"].upper())
        model = algo("MlpPolicy", make(data.iloc[:cut]), seed=p["seed"], verbose=0, device="cpu")
        model.learn(total_timesteps=int(p["timesteps"]))

        test = data.iloc[cut:]
        env = make(test)
        obs, _ = env.reset(seed=p["seed"])
        weights, values = [], []
        for _ in range(len(test) - 1):
            action, _ = model.predict(np.asarray(obs, dtype=np.float32), deterministic=True)
            obs, _, done, trunc, _ = env.step(action)
            cash, price, shares = env.state[0], env.state[1], env.state[2]
            total = cash + shares * price
            weights.append(shares * price / total if total > 0 else 0.0)
            values.append(total)
            if done or trunc:
                break
        # env.state after step k holds cash/shares at the close of test day k+1.
        dates = pd.to_datetime(test["date"].iloc[1: len(weights) + 1]).values
        d = df.loc[pd.Timestamp(test["date"].iloc[0]):pd.Timestamp(dates[-1])]
        res = from_equity(d, pd.Series(values, index=dates), pd.Series(weights, index=dates), req.capital, cost)
        res["extra"] = {**p, "out_of_sample_from": str(d.index[0].date()),
                        "note": "equity is FinRL's own simulation (integer shares, its buy/sell costs)"}
        return res
