"""Watchdog for the terminal's prices, run every 15 minutes in market hours by .github/workflows/price-watch.yml.

Reads what the terminal page itself reads (live.json and page/manifest.json on the public aj-live repo) plus the indicator
back-test's date, and sends a Telegram message for each problem price_health.watch() finds: once a day per problem, and once
more when it clears. The day's state is kept in watch.json on this repo's "watch" branch so repeated runs do not repeat a message.

  python price_watch.py            check and send
  python price_watch.py --dry      check and print, send nothing, keep no state
"""
from __future__ import annotations

import base64
import datetime as dt
import json
import os
import sys
from pathlib import Path

import requests

sys.path.insert(0, str(Path(__file__).parent))
import price_health as PH  # noqa: E402
import telegram as T  # noqa: E402

ROOT = Path(__file__).resolve().parents[2]
API = "https://api.github.com"
PUBLIC = os.environ.get("PUBLIC_LIVE_REPO", "").strip() or "prodadarjaiswal-lab/aj-live"
OWN = os.environ.get("GITHUB_REPOSITORY", "").strip() or "prodadarjaiswal-lab/Aj"
CLEAR = {"live_missing": "✅ The terminal can read live prices again.", "live_stale": "✅ Live prices are updating again.",
         "live_thin": "✅ The live feed covers the full stock list again.", "page_stale": "✅ The terminal's nightly data is up to date again.",
         "lab_stale": "✅ The indicator back-test has run again; grades are current."}


def _hdr() -> dict:
    tok = os.environ.get("GH_TOKEN", "").strip()
    return {"Accept": "application/vnd.github+json", **({"Authorization": f"Bearer {tok}"} if tok else {})}


def get_json(repo: str, path: str, ref: str | None = None) -> tuple[dict | None, str | None]:
    """A JSON file and its blob sha from a GitHub repo, or (None, None)."""
    try:
        r = requests.get(f"{API}/repos/{repo}/contents/{path}", params={"ref": ref} if ref else None, headers=_hdr(), timeout=30)
        if r.status_code != 200:
            return None, None
        j = r.json()
        raw = base64.b64decode(j["content"]) if j.get("content") else requests.get(j["download_url"], timeout=30).content
        return json.loads(raw), j.get("sha")
    except Exception as e:
        print(f"could not read {repo}/{path}: {type(e).__name__}")
        return None, None


def put_state(st: dict, sha: str | None) -> None:
    body = {"message": "price watch state", "branch": "watch",
            "content": base64.b64encode(json.dumps(st).encode()).decode(), **({"sha": sha} if sha else {})}
    r = requests.put(f"{API}/repos/{OWN}/contents/watch.json", json=body, headers=_hdr(), timeout=30)
    if r.status_code == 404 or (r.status_code == 422 and "branch" in r.text.lower()):
        # first run: make the branch from main, then write
        main = requests.get(f"{API}/repos/{OWN}/git/ref/heads/main", headers=_hdr(), timeout=30).json()["object"]["sha"]
        requests.post(f"{API}/repos/{OWN}/git/refs", json={"ref": "refs/heads/watch", "sha": main}, headers=_hdr(), timeout=30)
        r = requests.put(f"{API}/repos/{OWN}/contents/watch.json", json={k: v for k, v in body.items() if k != "sha"}, headers=_hdr(), timeout=30)
    if r.status_code not in (200, 201):
        print(f"watch state not saved ({r.status_code})")


def decide(found: dict[str, str], st: dict, day: str) -> tuple[list[str], dict]:
    """Messages to send now and the new state. Each problem is reported at most twice a day (it can clear and come back once)."""
    st = st if st.get("d") == day else {"d": day, "open": [], "count": {}}
    open_, count, msgs = set(st.get("open", [])), dict(st.get("count", {})), []
    for k, m in found.items():
        if k not in open_ and count.get(k, 0) < 2:
            msgs.append(m)
            open_.add(k)
            count[k] = count.get(k, 0) + 1
    for k in sorted(open_ - set(found)):
        msgs.append(CLEAR.get(k, f"✅ {k} is fine again."))
        open_.discard(k)
    return msgs, {"d": day, "open": sorted(open_), "count": count}


def main(argv=None) -> int:
    argv = sys.argv[1:] if argv is None else argv
    now = dt.datetime.now(PH.IST)
    live, _ = get_json(PUBLIC, "live.json")
    man, _ = get_json(PUBLIC, "manifest.json", "page")
    try:
        lab = json.loads((ROOT / "journal/indicator-lab.json").read_text(encoding="utf-8")).get("asof")
    except Exception:
        lab = None
    found = PH.watch(live, man, lab, now)
    print(f"{now:%Y-%m-%d %H:%M} IST · live {str((live or {}).get('t'))[:19]} · page {(man or {}).get('asof')} · lab {lab} · "
          f"problems: {', '.join(found) or 'none'}")
    if "--dry" in argv:
        for m in found.values():
            print(" ", m)
        return 0
    st, sha = get_json(OWN, "watch.json", "watch")
    msgs, new = decide(found, st or {}, now.date().isoformat())
    if msgs:
        T.send("\n\n".join(msgs))
    if new != (st or {}):
        put_state(new, sha)
    return 0


if __name__ == "__main__":
    sys.exit(main())
