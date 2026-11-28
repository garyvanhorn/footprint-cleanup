# Monthly rescan prompt

Use this as the prompt of a scheduled task (a Claude Code scheduled task or routine, cron calling your agent, or a monthly calendar reminder you paste it from). Replace `<RUN_FOLDER>`.

---

Run the footprint-cleanup skill in **rescan mode** on the run folder at `<RUN_FOLDER>`.

Rescan mode is read-only. Do not submit any form, delete or close any account, revoke any access, change any setting, open any email link or send any email. If something would need one of those, put it in `approvals.md` for me instead.

1. Read `state.json` and `progress.md`. If `state.json` is missing or cannot be parsed, stop and write that in `progress.md`.
2. For every broker in `brokers.json`, search for me with the fields in `state.json` `subject`. For any company whose opt-out is `completed` and that lists me again, mark it re-listed with today's date, save a screenshot to `proof/`, and queue a new opt-out in `approvals.md`.
3. Check every action's `follow_up_at`. Mark anything past due with no response as `overdue` and queue a follow-up.
4. Search the mailbox for new sign-up, receipt and subscription emails since `last_scan_at`. Add new sender domains as companies with decision `undecided`.
5. Check each email in scope on Have I Been Pwned. Record any new breach.
6. Run the scam checks on any removal-related email that arrived since `last_scan_at`. Record failures; do not act on any of them.
7. Set `last_scan_at` to today and `next_rescan_at` to one month from today. Recompute every count in `progress.md` from `state.json`.
8. Finish with a summary of at most five lines: re-listings, overdue requests, new companies, new breaches, suspicious emails, and the number of items waiting in `approvals.md`.
