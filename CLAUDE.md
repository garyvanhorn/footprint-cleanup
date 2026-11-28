# footprint-cleanup

GVX Digital's personal-data cleanup playbook: a Claude Code skill (`skills/footprint-cleanup/`) and a plain prompt (`prompt/`) that run a phased "remove me from the internet" cleanup with approvals, proof, legal requests, resumable state and a monthly rescan. Shared as a GitHub repo (`garyvanhorn/footprint-cleanup`, private until Gary approves making it public).

Status lives in `HANDOFF.md`. Read it first; update it before ending any turn that changed something.

## Rules for this repo

- **No real personal data anywhere.** Examples use "Jordan Sample", `example.com`/`example.net` emails and `.example` companies. Run `sh scripts/privacy-scan.sh` before every commit.
- **The safety limits in `skills/footprint-cleanup/references/safety-limits.md` are the product.** Never weaken them (no typing passwords/codes/ID numbers, no ID uploads, no payments, no CAPTCHA solving, no clicking email links, no action without per-item approval).
- **Our own words.** This was inspired by a shared prompt Gary saw; never copy its text. Do not use Elon Musk's name, photo or likeness. A one-line credit to the public five-step idea (question, delete, simplify, speed up, automate) is in the README and is enough.
- **Brand is GVX Digital**, not Gary personally.
- `brokers.json` is the source of truth; `data/brokers.csv` is built from it (`node scripts/build-csv.mjs`). After changing brokers, run `node scripts/check-brokers.mjs --write` and rebuild the CSV. CI fails if the CSV is stale.
- Making the repo public is publishing: only Gary approves it.
- Commits: no Co-Authored-By or Claude-Session lines.

## Layout

| Path | What |
|---|---|
| `skills/footprint-cleanup/` | The skill, broker list, references, templates (everything the skill needs lives here so it can be copied to `~/.claude/skills/`) |
| `prompt/` | Plain prompt and monthly rescan prompt |
| `examples/sample-run/` | Made-up run |
| `data/brokers.csv` | Built copy of the broker list |
| `scripts/` | `check-brokers.mjs`, `build-csv.mjs`, `privacy-scan.sh` |
