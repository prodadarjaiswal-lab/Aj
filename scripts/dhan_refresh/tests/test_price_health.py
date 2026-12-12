import datetime as dt
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import price_health as PH  # noqa: E402
import price_watch as PW  # noqa: E402

IST = PH.IST
MON = dt.datetime(2026, 12, 14, 11, 0, tzinfo=IST)          # a Monday, market open


def q(px=100.0, n=498, opened=True):
    return {"NSE_EQ": {str(i): [px + i, 99.0 if opened else 0, 0, 0, 98.0] for i in range(n)}, "IDX_I": {"13": [25000.0, 1, 0, 0, 24900.0]}}


def test_failures_warn_once_after_two_minutes_then_recover():
    h = PH.Health()
    assert h.poll_failed(MON) == []
    assert h.poll_failed(MON + dt.timedelta(seconds=60)) == []
    m = h.poll_failed(MON + dt.timedelta(seconds=125), "Timeout")
    assert len(m) == 1 and "stopped" in m[0] and "11:00" in m[0]
    assert h.poll_failed(MON + dt.timedelta(seconds=200)) == []          # not repeated
    back = h.poll_ok(q(), MON + dt.timedelta(seconds=210))
    assert any("updating again" in x for x in back)


def test_frozen_prices_warn_after_five_minutes_only_when_traded():
    h = PH.Health()
    t = MON
    out = []
    for k in range(70):                                                     # 70 polls, 5 s apart, same prices
        out += h.poll_ok(q(), t + dt.timedelta(seconds=5 * k))
    assert sum("frozen" in x for x in out) == 1
    assert any("moving again" in x for x in h.poll_ok(q(101), t + dt.timedelta(seconds=400)))
    hol = PH.Health()                                                       # holiday: nothing opened
    assert all(not hol.poll_ok(q(opened=False), t + dt.timedelta(seconds=5 * k)) for k in range(80))


def test_thin_feed_and_mirror():
    h = PH.Health()
    assert any("only 120 stocks" in x for x in h.poll_ok(q(n=120), MON))
    assert h.mirror(False, MON) == [] and len(h.mirror(False, MON + dt.timedelta(seconds=130))) == 1
    assert any("getting live prices again" in x for x in h.mirror(True, MON + dt.timedelta(seconds=140)))


def test_watch_flags_stale_live_page_and_lab():
    live = {"t": "2026-12-14 10:40:00", "q": q()}
    assert PH.watch(live | {"t": "2026-12-14 10:58:00"}, {"asof": "2026-12-11"}, "2026-12-11", MON) == {}
    found = PH.watch(live, {"asof": "2026-12-10"}, "2026-12-05", MON)
    assert set(found) == {"live_stale", "page_stale", "lab_stale"}
    sat = dt.datetime(2026, 12, 12, 11, 0, tzinfo=IST)
    assert PH.watch({"t": "2026-12-11 15:35:05", "q": q()}, {"asof": "2026-12-11"}, "2026-12-11", sat) == {}
    hol = {"t": "2026-12-14 09:30:00", "q": q(opened=False)}
    assert PH.watch(hol, {"asof": "2026-12-11"}, "2026-12-11", MON) == {}


def test_decide_sends_each_problem_once_and_says_when_it_clears():
    msgs, st = PW.decide({"live_stale": "a"}, {}, "2026-12-14")
    assert msgs == ["a"] and st["open"] == ["live_stale"]
    msgs, st = PW.decide({"live_stale": "a"}, st, "2026-12-14")
    assert msgs == []
    msgs, st = PW.decide({}, st, "2026-12-14")
    assert len(msgs) == 1 and msgs[0].startswith("✅") and st["open"] == []
    msgs, st = PW.decide({"live_stale": "a"}, st, "2026-12-14")
    assert msgs == ["a"]
    msgs, st = PW.decide({}, st, "2026-12-14")
    msgs, st = PW.decide({"live_stale": "a"}, st, "2026-12-14")
    assert msgs == []                                                       # at most twice a day
    msgs, _ = PW.decide({"live_stale": "a"}, st, "2026-12-15")
    assert msgs == ["a"]                                                    # new day
