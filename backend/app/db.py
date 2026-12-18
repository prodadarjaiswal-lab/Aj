"""Tiny SQLite store: your trades and back-test runs. Plain sqlite3, no ORM, so it is easy to read."""
from __future__ import annotations

import json
import sqlite3
from contextlib import contextmanager
from pathlib import Path

from . import config

SCHEMA = """
CREATE TABLE IF NOT EXISTS trades (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    symbol TEXT NOT NULL,
    side TEXT NOT NULL CHECK (side IN ('long', 'short')),
    qty REAL NOT NULL,
    entry_date TEXT NOT NULL,
    entry_price REAL NOT NULL,
    exit_date TEXT,
    exit_price REAL,
    stop REAL,
    target REAL,
    fees REAL NOT NULL DEFAULT 0,
    setup TEXT,
    tags TEXT NOT NULL DEFAULT '[]',
    notes TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS backtests (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    engine TEXT NOT NULL,
    strategy TEXT,
    symbol TEXT NOT NULL,
    request TEXT NOT NULL,
    metrics TEXT,
    result TEXT,
    status TEXT NOT NULL,
    error TEXT
);
"""


def path() -> Path:
    return config.DB_PATH


@contextmanager
def connect():
    p = path()
    p.parent.mkdir(parents=True, exist_ok=True)
    con = sqlite3.connect(p)
    con.row_factory = sqlite3.Row
    try:
        con.executescript(SCHEMA)
        yield con
        con.commit()
    finally:
        con.close()


def row_to_trade(r: sqlite3.Row) -> dict:
    d = dict(r)
    d["tags"] = json.loads(d.get("tags") or "[]")
    return d


def row_to_backtest(r: sqlite3.Row, full: bool = True) -> dict:
    d = dict(r)
    for k in ("request", "metrics", "result"):
        d[k] = json.loads(d[k]) if d.get(k) else None
    if not full:
        d.pop("result", None)
    return d
