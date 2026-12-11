"""Settings for the journal backend. Everything can be overridden with environment variables."""
from __future__ import annotations

import os
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parents[1]
REPO_ROOT = BACKEND_DIR.parent

# SQLite file holding your own trades and every back-test run.
DB_PATH = Path(os.environ.get("JOURNAL_DB", BACKEND_DIR / "journal.db"))

# The desk's ledger written by scripts/dhan_refresh/journal.py.
DESK_LEDGER = Path(os.environ.get("DESK_LEDGER", REPO_ROOT / "journal" / "recommendations.json"))

# Where cached price CSVs and generated Lean projects go.
CACHE_DIR = Path(os.environ.get("JOURNAL_CACHE", BACKEND_DIR / ".cache"))

# Round-trip cost used by the desk (journal.py COST = 0.0025): brokerage, STT, stamp, exchange, GST.
# The back-tester charges half of it on every buy and every sell.
ROUND_TRIP_COST = float(os.environ.get("ROUND_TRIP_COST", "0.0025"))

# Default data provider: yfinance, openbb, csv or synthetic.
DEFAULT_PROVIDER = os.environ.get("DATA_PROVIDER", "yfinance")
