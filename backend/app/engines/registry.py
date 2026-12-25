from __future__ import annotations

from .finrl_engine import FinRLEngine
from .lean_engine import LeanEngine
from .ml import MLEngine
from .native import NativeEngine
from .qlib_engine import QlibEngine

ENGINES = {e.name: e for e in (NativeEngine(), MLEngine(), QlibEngine(), FinRLEngine(), LeanEngine())}


def describe() -> list[dict]:
    out = []
    for e in ENGINES.values():
        ok, why = e.available()
        out.append({"name": e.name, "available": ok, "detail": why, "description": e.description})
    return out
