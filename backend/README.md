# Trading journal backend

A small FastAPI server for the journal: log your own trades, pull prices, and back-test strategies on five
engines, including the four open-source quant projects from the "free from the giants" list. It sits next to the
desk in `scripts/dhan_refresh/` and reads its ledger, but does not change anything the daily run does.

Research software, not advice.

## Run it

```bash
cd backend
python3.11 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
# optional engines (big download: torch, qlib, FinRL, OpenBB, LEAN CLI)
pip install --index-url https://download.pytorch.org/whl/cpu torch
pip install -r requirements-engines.txt
uvicorn app.main:app --reload
```

Open http://127.0.0.1:8000/docs for a page where you can try every endpoint.
Run the tests with `python -m pytest -q tests` (offline: they use synthetic prices).

## How it fits together

```
                 your app / the /docs page
                           |
                     app/main.py (FastAPI)
        ┌──────────────┬───┴──────────────┬───────────────────────┐
   trades + stats   desk ledger       market data              back-tests
   (SQLite, db.py)  (journal/         (data/providers.py)      (engines/registry.py)
    journal.py      recommendations     yfinance | OpenBB         native  ml  qlib  finrl  lean
                    .json, read-only)   csv | synthetic              \    |    |     |     /
                                                              engines/metrics.py: same equity curve,
                                                              charges and metrics for every engine
```

* **Prices** come back in one shape (date index; open, high, low, close, volume) whatever the source.
  NSE symbols get `.NS` for Yahoo (`RELIANCE` becomes `RELIANCE.NS`; use `^NSEI` for the Nifty 50).
  For Dhan data, save a CSV to `.cache/prices/<SYMBOL>.csv` and use `provider=csv`.
* **Charges** default to the desk's 0.25% round trip (`journal.py` COST), half on each buy and sell.
* **No peeking**: a strategy decides at the close of day t with data up to t, and the position earns the
  move from t to t+1. The tests check every strategy gives the same answers with future bars removed.

## The engines

| engine | from | what it does |
|---|---|---|
| `native` | built in | Rule strategies in `app/strategies.py`: `sma_cross`, `rsi_reversion`, `donchian_breakout`, `hi52_volume` (the desk's hi52v), `bollinger_reversion`, `buy_and_hold`. Fast. |
| `ml` | stefan-jansen/machine-learning-for-trading | Walk-forward LightGBM on the book's style of alpha factors (`app/features.py`, ch. 4 and 12). Refits every 63 sessions; only out-of-sample days count. |
| `qlib` | microsoft/qlib | Our factors go into qlib through a `StaticDataLoader` (no qlib data download), qlib's `LGBModel` trains on train/valid splits and predicts the test period. Experiments are logged to a local MLflow file. |
| `finrl` | AI4Finance-Foundation/FinRL | FinRL's `StockTradingEnv` with a stable-baselines3 PPO (or A2C) agent: trained on the first 70%, then trades the rest. Scored on FinRL's own equity curve. |
| `lean` | QuantConnect/Lean | Writes a LEAN Python project (your prices as custom data, the desk's fees) for `sma_cross`, `rsi_reversion` or `donchian_breakout`. If the `lean` CLI and Docker are set up it runs `lean backtest`; otherwise it gives you the folder and command. |

**OpenBB** (OpenBB-finance/OpenBB) is a data provider rather than an engine: `provider=openbb`.

## Endpoints

| | |
|---|---|
| `GET /engines`, `GET /strategies` | what is installed, and each strategy's parameters |
| `GET /prices/{symbol}?provider=&start=&end=` | daily bars |
| `POST/GET /trades`, `GET/PATCH/DELETE /trades/{id}` | your trades; each comes back with P&L, return and R-multiple |
| `GET /journal/stats` | win rate, expectancy, profit factor, average R, drawdown, results per setup |
| `GET /journal/desk`, `GET /journal/desk/recs` | the desk's ledger of trade plans and their outcomes |
| `POST /backtests` | run one back-test (stored with its equity curve and trades) |
| `POST /backtests/compare` | several engines or strategies on the same stock and dates, side by side |
| `GET /backtests`, `GET /backtests/{id}` | past runs |
| `POST /trades/{id}/replay` | back-test a strategy on a trade's stock over the years before it |

Example:

```bash
curl -X POST localhost:8000/backtests -H 'content-type: application/json' -d '{
  "symbol": "RELIANCE", "engine": "native", "strategy": "donchian_breakout",
  "params": {"entry": 55, "exit": 20}, "start": "2015-01-01", "capital": 100000}'

curl -X POST localhost:8000/backtests/compare -H 'content-type: application/json' -d '{
  "symbol": "TCS", "runs": [{"engine": "native", "strategy": "sma_cross"},
                            {"engine": "ml"}, {"engine": "qlib"},
                            {"engine": "finrl", "params": {"timesteps": 20000}}]}'
```

## Reading the results honestly

One stock, one strategy, many parameters: something will look good by luck. The desk's own rule applies here
too. Prefer a result that holds in the early years and the recent years, beats `buy_and_hold` after charges,
and does not need a very specific parameter. The ML and RL engines in particular are learning tools; treat a
great-looking FinRL curve on one stock as a reason to look for the mistake.

## Adding things

* A strategy: a function `(df, **params) -> position Series` in `app/strategies.py`, added to `STRATEGIES`.
* A factor: a column in `app/features.py`; the ml and qlib engines pick it up.
* An engine: a class with `name`, `description`, `available()` and `run(df, req, cost)` in `app/engines/`,
  listed in `engines/registry.py`.
