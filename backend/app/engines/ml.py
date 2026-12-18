"""Walk-forward gradient boosting on ML4T-style factors (Jansen, ch. 12).

Every `retrain` sessions the model is refit on all earlier rows whose label is already known, then predicts
the next block. Long when the predicted chance of a positive `horizon`-day return is at least `threshold`.
Only the out-of-sample period is scored. Uses LightGBM when installed, else scikit-learn.
"""
from __future__ import annotations

import numpy as np
import pandas as pd

from ..features import factors, forward_return
from .base import BacktestRequest
from .metrics import run_positions

DEFAULTS = {"horizon": 5, "retrain": 63, "min_train": 504, "threshold": 0.55}


def make_model(seed: int = 7):
    try:
        import lightgbm as lgb

        return lgb.LGBMClassifier(n_estimators=200, learning_rate=0.03, num_leaves=15, min_child_samples=40,
                                  subsample=0.8, subsample_freq=1, colsample_bytree=0.8, random_state=seed, verbose=-1)
    except ImportError:
        from sklearn.ensemble import HistGradientBoostingClassifier

        return HistGradientBoostingClassifier(max_iter=200, learning_rate=0.05, random_state=seed)


def walk_forward_proba(X: pd.DataFrame, y: pd.Series, horizon: int, retrain: int, min_train: int, fit_predict) -> pd.Series:
    proba = pd.Series(np.nan, index=X.index)
    n = len(X)
    for start in range(min_train, n, retrain):
        train_end = start - horizon  # labels of rows >= start-horizon need prices from the test block
        tr = slice(0, train_end)
        Xt, yt = X.iloc[tr], y.iloc[tr]
        ok = yt.notna() & Xt.notna().all(axis=1)
        if ok.sum() < 200 or yt[ok].nunique() < 2:
            continue
        te = X.iloc[start:start + retrain]
        proba.iloc[start:start + retrain] = fit_predict(Xt[ok], yt[ok], te)
    return proba


class MLEngine:
    name = "ml"
    description = "Walk-forward LightGBM on ML4T-style alpha factors (machine-learning-for-trading ch. 4 and 12)."

    def available(self):
        return True, "ok"

    def run(self, df, req: BacktestRequest, cost: float) -> dict:
        p = {**DEFAULTS, **req.params}
        X = factors(df)
        y = (forward_return(df["close"], p["horizon"]) > 0).astype(float).where(forward_return(df["close"], p["horizon"]).notna())

        def fit_predict(Xt, yt, te):
            m = make_model()
            m.fit(Xt.fillna(0), yt.astype(int))
            return m.predict_proba(te.fillna(0))[:, 1]

        proba = walk_forward_proba(X, y, p["horizon"], p["retrain"], p["min_train"], fit_predict)
        return score_proba(df, proba, p["threshold"], req, cost, {"model": type(make_model()).__name__, **p})


def score_proba(df, proba: pd.Series, threshold: float, req: BacktestRequest, cost: float, info: dict) -> dict:
    oos = proba.first_valid_index()
    if oos is None:
        raise ValueError("not enough history to train; use an earlier start date (needs about 3 years)")
    d = df.loc[oos:]
    pos = (proba.loc[oos:] >= threshold).astype(float)
    res = run_positions(d, pos, req.capital, cost)
    res["extra"] = {**info, "out_of_sample_from": str(oos.date()),
                    "last_signal": {"date": str(proba.index[-1].date()), "p_up": round(float(proba.iloc[-1]), 3)}
                    if pd.notna(proba.iloc[-1]) else None}
    return res
