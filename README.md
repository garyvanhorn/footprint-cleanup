# Footprint Cleanup

**An AI agent playbook for removing your personal data from the internet and keeping it removed.** Made by GVX Digital.

Footprint Cleanup tells an AI agent how to run a full personal-data cleanup for you: find every company that holds your data, decide with you what goes, file the opt-outs, deletions and legal privacy requests, keep proof of each one, lock down the accounts you keep, and check every month that nothing came back. Every account deletion, legal request and form submission waits for your OK.

It comes in two forms:

- a **Claude Code skill** (`skills/footprint-cleanup/`), with a data-broker list, request templates and state files the agent works from
- a **plain prompt** (`prompt/footprint-cleanup-prompt.md`) you can paste into any agent that has a browser and mailbox access

## What it does

| Phase | What happens |
|---|---|
| 1. Map | Searches your inbox for sign-ups, receipts and subscriptions; lists your password-manager entries by domain; reviews connected apps and OAuth grants; searches data brokers and people-search sites for listings of you. |
| 2. Decide | Proposes keep, delete, opt out or revoke for each company, with a reason. You approve in batches. |
| 3. Delete and opt out | Uses legal shortcuts first (California's DROP platform, parent-company suppression portals), then broker forms, account deletions, legal requests and app revocations. Screenshots before and after, confirmation numbers, deadlines. |
| 4. Harden | Alias emails, permissions, ad tracking and Global Privacy Control, 2FA, Have I Been Pwned breach checks, credit-freeze reminders. |
| 5. Follow up | Tracks legal deadlines, sends follow-ups, then appeals or regulator complaints. |
| 6. Automate | A monthly, read-only rescan that catches re-listings, overdue requests, new sign-ups and new breaches, and queues them for your OK. |

The phase order borrows the widely shared five-step engineering idea of questioning requirements, deleting, simplifying, speeding up and then automating, applied to a person's data.

## What makes it different

- **A broker list as data.** `skills/footprint-cleanup/brokers.json` (and `data/brokers.csv`): 39 brokers and people-search sites with opt-out URL, method, what each form asks for, typical processing time and parent company, so one request to a parent portal covers its sister sites. `scripts/check-brokers.mjs` re-checks every opt-out page.
- **Legal request templates** for CCPA/CPRA, the US state privacy laws and GDPR/UK GDPR, with a deadline table (`references/legal-deadlines.md`), follow-up, appeal and regulator-complaint letters.
- **Proof for every action**: a screenshot before and after, a confirmation, a log line.
- **Scam checks on removal emails.** Removal work produces a flood of "verify your request" mail, which is exactly what phishers copy. The agent never clicks inside an email; it checks the sender, authentication, link domain and what is being asked, then asks you.
- **Resume anywhere.** State is saved after every item, so a long run can stop and pick up later without resubmitting anything.
- **Re-listing detection.** Brokers re-acquire data. The monthly rescan compares against what was removed and flags re-listings with dates and proof.
- **Measured counts only.** Every number in the reports is counted from the state file. Nothing is estimated.
- **Hard limits.** The agent never types passwords, codes, card numbers or ID numbers, never uploads an ID, never pays, never solves CAPTCHAs, never follows email links, and never acts without your approval. See `skills/footprint-cleanup/references/safety-limits.md`.

## Quick start

### Claude Code

```bash
git clone https://github.com/garyvanhorn/footprint-cleanup.git
```

```bash
cp -R footprint-cleanup/skills/footprint-cleanup ~/.claude/skills/
```

Then, in a new Claude Code session:

> Run the footprint-cleanup skill. My run folder is ~/footprint-cleanup-run.

The agent asks for the inputs it needs, then starts mapping. For browser work, connect a browser tool (for example Claude in Chrome). For sign-ins, use your password manager's autofill integration; the agent never handles a password.

### Any other agent

Open `prompt/footprint-cleanup-prompt.md`, copy everything below the line, and paste it as the agent's instructions. Attach `skills/footprint-cleanup/brokers.json` and the `templates/` folder if the agent accepts files.

### The monthly rescan

Schedule `prompt/monthly-rescan-prompt.md` with your agent's scheduler (or a monthly calendar reminder you paste it from). The rescan only reads and queues; you approve anything it finds in a normal session.

## Your data stays with you

The agent keeps its working files (`state.json`, logs, screenshots) in a folder you choose, outside this repo. That folder contains your personal data: keep it local, preferably encrypted, and never commit or upload it. The repo's `.gitignore` blocks the usual names in case you put a run folder here by mistake.

## Repo layout

| Path | What it is |
|---|---|
| `skills/footprint-cleanup/SKILL.md` | The skill: phases, state rules, approval format |
| `skills/footprint-cleanup/brokers.json` | Broker and people-search list (source of truth) |
| `skills/footprint-cleanup/references/` | Safety limits, scam checks, legal deadlines, hardening, inbox queries |
| `skills/footprint-cleanup/templates/legal/` | Request letters |
| `skills/footprint-cleanup/templates/state/` | Starting copies of the run files |
| `prompt/` | Plain prompt and monthly rescan prompt |
| `data/brokers.csv` | Spreadsheet copy of the broker list, built from the JSON |
| `examples/sample-run/` | A complete run with made-up data |
| `scripts/` | Broker link check, CSV build, privacy scan |

## Limits worth knowing

- Opt-outs reduce exposure; they do not erase public records (court, property, voter files) at the source. Brokers can re-collect, which is why the rescan exists.
- Some brokers make opt-out hard on purpose (phone verification, CAPTCHAs, account creation). The agent hands those steps to you rather than working around them.
- The legal summaries are a tracking aid, not legal advice. Laws change; check the current statute before relying on a deadline in a dispute.
- Never give a removal form more than it needs. Legitimate opt-outs do not need your SSN or a photo of your ID.

## Contributing

Broker URLs change constantly. Fixes and new entries are welcome; see [CONTRIBUTING.md](CONTRIBUTING.md).

## License

MIT. See [LICENSE](LICENSE). Made by [GVX Digital](https://gvxdigital.com).
