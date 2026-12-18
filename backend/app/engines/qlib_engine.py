"""Microsoft qlib (microsoft/qlib) as a model engine.

qlib normally reads its own binary market data. Here we hand it our prices through a StaticDataLoader, so no
qlib data download is needed: our ML4T-style factors become qlib features, the forward return becomes the
label, and qlib's LGBModel (its LightGBM model-zoo entry) is trained on a train/valid split and predicts the
test period. The predictions are then traded by the built-in engine with the desk's charges, because qlib's
own exchange simulator needs qlib-format data. Experiments are tracked in a local MLflow SQLite file.
"""
from __future__ import annotations

import os

import pandas as pd

from .. import config
from ..features import factors, forward_return
from .base import BacktestRequest, has
from .ml import score_proba

DEFAULTS = {"horizon": 5, "train_frac": 0.6, "valid_frac": 0.15, "threshold": 0.0, "num_boost_round": 300}
_INIT = False


def _init():
    global _INIT
    if _INIT:
        return
    import qlib

    os.environ.setdefault("MLFLOW_DISABLE_AGENT_HINT", "1")
    root = config.CACHE_DIR / "qlib"
    (root / "calendars").mkdir(parents=True, exist_ok=True)
    qlib.init(provider_uri=str(root), region="cn", logging_level=40,
              exp_manager={"class": "MLflowExpManager", "module_path": "qlib.workflow.expm",
                           "kwargs": {"uri": f"sqlite:///{root / 'mlflow.db'}", "default_exp_name": "journal"}})
    _INIT = True


class QlibEngine:
    name = "qlib"
    description = "microsoft/qlib LGBModel trained on our factors via a StaticDataLoader; traded by the native engine."

    def available(self):
        return has("qlib", "lightgbm")

    def run(self, df, req: BacktestRequest, cost: float) -> dict:
        from qlib.contrib.model.gbdt import LGBModel
        from qlib.data.dataset import DatasetH
        from qlib.data.dataset.handler import DataHandlerLP
        from qlib.data.dataset.loader import StaticDataLoader
        from qlib.workflow import R

        p = {**DEFAULTS, **req.params}
        _init()
        X, y = factors(df), forward_return(df["close"], p["horizon"])
        frame = pd.concat({"feature": X, "label": y.to_frame("LABEL0")}, axis=1).iloc[252:]  # skip factor warm-up
        frame = frame[frame["label"]["LABEL0"].notna()]
        idx = frame.index
        if len(idx) < 600:
            raise ValueError("qlib engine needs about 4 years of history; use an earlier start date")
        frame.index = pd.MultiIndex.from_arrays([idx, [req.symbol.upper()] * len(idx)], names=["datetime", "instrument"])
        a, b, h = int(len(idx) * p["train_frac"]), int(len(idx) * (p["train_frac"] + p["valid_frac"])), p["horizon"]
        seg = {"train": (idx[0], idx[a - h]), "valid": (idx[a], idx[b - h]), "test": (idx[b], df.index[-1])}
        # Test rows need features only, so add the latest rows (no label yet) back for the live prediction.
        tail = pd.concat({"feature": X.loc[idx[-1]:].iloc[1:], "label": y.loc[idx[-1]:].iloc[1:].to_frame("LABEL0")}, axis=1)
        if len(tail):
            tail.index = pd.MultiIndex.from_arrays([tail.index, [req.symbol.upper()] * len(tail)], names=frame.index.names)
            frame = pd.concat([frame, tail])
        ds = DatasetH(DataHandlerLP(data_loader=StaticDataLoader(config=frame)), segments=seg)
        model = LGBModel(num_boost_round=p["num_boost_round"], early_stopping_rounds=30, num_leaves=15,
                         learning_rate=0.03, verbose=-1)
        with R.start(experiment_name="journal", recorder_name=f"{req.symbol}-{idx[b].date()}"):
            model.fit(ds)
            pred = model.predict(ds, segment="test")
        pred = pred.droplevel("instrument").reindex(df.index)
        # pred is the expected `horizon`-day return; score_proba goes long where pred >= threshold.
        return score_proba(df, pred, p["threshold"], req, cost,
                           {"model": "qlib.contrib.model.gbdt.LGBModel", "segments": {k: [str(s.date()), str(e.date())] for k, (s, e) in seg.items()}, **p})
