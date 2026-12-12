"""Telegram warnings when live prices stop updating (ADARSH 12 Dec 2026: "whenever there is an issue, throw a message on Telegram").

Two parts share the checks here:
- Health, used inside live_poller.py while it streams: warns once when Dhan polls keep failing, when the copy to the public
  aj-live repo (what the terminal page reads) keeps failing, or when every price stays frozen; says once when it is back.
- watch(), run by price_watch.py every 15 minutes in market hours from its own workflow: catches what the streaming job cannot
  report itself (it never started, or died without its failure step running), stale nightly page data and stale back-tests.

Pure functions and a small class, so tests can drive them with fixed clocks. Nothing here sends; callers send the messages.
"""
from __future__ import annotations

import datetime as dt

IST = dt.timezone(dt.timedelta(hours=5, minutes=30))
FAIL_SECS = 120        # Dhan polls failing this long in a row
MIRROR_SECS = 120      # aj-live copy failing this long in a row (the page then shows old prices)
FROZEN_SECS = 300      # every price identical for this long while the market is open
MIN_STOCKS = 400       # live.json normally carries about 498 Nifty 500 stocks


def market_open(now: dt.datetime) -> bool:
    """NSE cash session on a weekday, 09:15-15:30 IST. Holidays are not known here; callers say so in the message."""
    n = now.astimezone(IST)
    return n.weekday() < 5 and dt.time(9, 15) <= n.time() <= dt.time(15, 30)


def snapshot(q: dict) -> tuple:
    """Last prices of every stock and index, to tell a frozen feed from a moving one."""
    return tuple(sorted((seg, sid, (v or [0])[0]) for seg in ("NSE_EQ", "IDX_I") for sid, v in (q.get(seg) or {}).items()))


class Health:
    """Tracks the streaming job. Each method returns a list of messages to send (usually empty)."""

    def __init__(self):
        self.fail_since = None
        self.mirror_since = None
        self.frozen_since = None
        self.last_snap = None
        self.open = set()          # problems already reported and not yet cleared

    def _raise(self, key: str, msg: str) -> list[str]:
        if key in self.open:
            return []
        self.open.add(key)
        return [msg]

    def _clear(self, key: str, msg: str) -> list[str]:
        if key not in self.open:
            return []
        self.open.discard(key)
        return [msg]

    def poll_ok(self, q: dict, now: dt.datetime) -> list[str]:
        out = []
        self.fail_since = None
        out += self._clear("fail", f"✅ Live prices are updating again ({now.astimezone(IST):%H:%M} IST).")
        snap = snapshot(q)
        n_eq = len(q.get("NSE_EQ") or {})
        # on a holiday nothing opens (every open is zero) and the poller stops itself at 09:30: no warnings then
        traded = any((v or [0, 0])[1] > 0 for v in (q.get("NSE_EQ") or {}).values() if len(v or []) > 1)
        if not traded:
            self.last_snap = snap
            return out
        if market_open(now) and n_eq < MIN_STOCKS:
            out += self._raise("thin", f"⚠️ Live feed: only {n_eq} stocks are updating (normally about 498). Some prices on the terminal will be old.")
        elif n_eq >= MIN_STOCKS:
            out += self._clear("thin", f"✅ Live feed covers {n_eq} stocks again.")
        if snap == self.last_snap and market_open(now):
            self.frozen_since = self.frozen_since or now
            if (now - self.frozen_since).total_seconds() >= FROZEN_SECS:
                out += self._raise("frozen", f"⚠️ Live prices look frozen: every price has been the same since "
                                             f"{self.frozen_since.astimezone(IST):%H:%M} IST. Dhan may be sending stale quotes.")
        elif snap != self.last_snap:
            self.frozen_since = None
            out += self._clear("frozen", f"✅ Live prices are moving again ({now.astimezone(IST):%H:%M} IST).")
        self.last_snap = snap
        return out

    def poll_failed(self, now: dt.datetime, why: str = "") -> list[str]:
        self.fail_since = self.fail_since or now
        if (now - self.fail_since).total_seconds() >= FAIL_SECS:
            return self._raise("fail", f"⚠️ Live prices stopped: Dhan price requests have failed since "
                                       f"{self.fail_since.astimezone(IST):%H:%M} IST{f' ({why[:80]})' if why else ''}. Retrying.")
        return []

    def mirror(self, ok: bool, now: dt.datetime) -> list[str]:
        if ok:
            self.mirror_since = None
            return self._clear("mirror", "✅ The terminal is getting live prices again.")
        self.mirror_since = self.mirror_since or now
        if (now - self.mirror_since).total_seconds() >= MIRROR_SECS:
            return self._raise("mirror", "⚠️ The terminal page is not getting new prices: copying them to the public aj-live repo "
                                         f"has failed since {self.mirror_since.astimezone(IST):%H:%M} IST. Prices on the page will look stuck.")
        return []


def _age_min(t: str, now: dt.datetime) -> float | None:
    try:
        at = dt.datetime.strptime(str(t)[:19], "%Y-%m-%d %H:%M:%S").replace(tzinfo=IST)
    except ValueError:
        return None
    return (now - at).total_seconds() / 60


def last_session(now: dt.datetime) -> dt.date:
    """The most recent weekday whose close has passed (holidays not known)."""
    n = now.astimezone(IST)
    d = n.date() if n.time() >= dt.time(15, 30) else n.date() - dt.timedelta(days=1)
    while d.weekday() >= 5:
        d -= dt.timedelta(days=1)
    return d


def watch(live: dict | None, manifest: dict | None, lab_asof: str | None, now: dt.datetime) -> dict[str, str]:
    """Problems found right now, keyed so the caller can send each once a day. Empty when all is well.
    live = aj-live live.json, manifest = aj-live page/manifest.json, lab_asof = journal/indicator-lab.json "asof"."""
    n = now.astimezone(IST)
    out: dict[str, str] = {}
    hol = " If today is an NSE holiday, ignore this."
    if market_open(n) and n.time() >= dt.time(9, 25):
        if not live or not live.get("t"):
            out["live_missing"] = "⚠️ Live prices: the terminal's live.json could not be read." + hol
        else:
            age = _age_min(live["t"], n)
            eq = (live.get("q") or {}).get("NSE_EQ") or {}
            holiday = str(live["t"])[:10] == n.date().isoformat() and eq and not any(len(v or []) > 1 and v[1] > 0 for v in eq.values())
            if holiday:
                return out                     # the feed ran today and nothing opened: an NSE holiday, nothing to warn about
            if age is None or age > 5:
                out["live_stale"] = (f"⚠️ Live prices stopped: the last update the terminal can see is {str(live['t'])[:16]} IST"
                                     f"{f' ({int(age)} min ago)' if age is not None and age < 600 else ''}. The live price job may not be running.{hol}")
            else:
                n_eq = len((live.get("q") or {}).get("NSE_EQ") or {})
                if n_eq < MIN_STOCKS:
                    out["live_thin"] = f"⚠️ Live feed: only {n_eq} stocks are updating (normally about 498)."
    if n.weekday() < 5 and n.time() >= dt.time(9, 20):
        # the nightly refresh after the last close should have sent the page's data
        want = last_session(n.replace(hour=9, minute=0)) if n.time() < dt.time(18, 0) else last_session(n)
        got = str((manifest or {}).get("asof") or "")[:10]
        if not got or got < want.isoformat():
            out["page_stale"] = (f"⚠️ The terminal's nightly data is from {got or 'an unknown date'}, not {want:%d %b}. "
                                 "Signals, picks and back-test grades are a day or more old; the nightly refresh may have failed.")
        lab = str(lab_asof or "")[:10]
        if not lab or (want - dt.date.fromisoformat(lab)).days > 3:
            out["lab_stale"] = (f"⚠️ The indicator back-test last ran {lab or 'never'}. Back-test grades on the terminal are out of date.")
    return out
