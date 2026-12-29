#!/usr/bin/env python3
"""Add the next 2-5 queued LeetCode solutions, one commit each."""
import json
import os
import random
import subprocess
from datetime import datetime
from zoneinfo import ZoneInfo

QUEUE = ".github/scripts/solutions_queue.json"
STATE = ".github/scripts/solutions_state.json"


def run(*args):
    subprocess.run(args, check=True)


def main():
    if os.environ.get("GITHUB_EVENT_NAME") == "schedule":
        if datetime.now(ZoneInfo("America/New_York")).hour != 8:
            print("Not 8am in New York; skipping.")
            return
    with open(QUEUE) as f:
        queue = json.load(f)
    done = []
    if os.path.exists(STATE):
        with open(STATE) as f:
            done = json.load(f)
    remaining = [s for s in queue if s["slug"] not in done]
    if not remaining:
        print("Queue empty.")
        return
    run("git", "config", "user.name", "Aarya Vulupala")
    run("git", "config", "user.email", "aaryavulupala0@gmail.com")
    requested = os.environ.get("COMMIT_COUNT", "").strip()
    count = int(requested) if requested.isdigit() else random.randint(2, 5)
    count = min(count, len(remaining))
    for sol in remaining[:count]:
        path = f"leetcode/{sol['slug']}.py"
        os.makedirs("leetcode", exist_ok=True)
        with open(path, "w") as f:
            f.write(sol["code"])
        done.append(sol["slug"])
        with open(STATE, "w") as f:
            json.dump(done, f, indent=2)
        run("git", "add", path, STATE)
        run("git", "commit", "-m", f"feat: add {sol['title']} solution")
    run("git", "push")


if __name__ == "__main__":
    main()
