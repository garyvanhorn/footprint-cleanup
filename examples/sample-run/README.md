# Sample run (made-up data)

Everything here is invented: "Jordan Sample" is not a real person, the `.example` companies do not exist, and the email addresses use the reserved `example.com` / `example.net` domains. Real broker names appear only to show what an entry looks like. The `proof/` folder is empty on purpose; a real run keeps screenshots there, and they never go in git.

The snapshot is taken right after the first monthly rescan (2026-02-10): most opt-outs are done, one broker re-listed the person, one is overdue, one is blocked on an ID request, and a scam email was caught.

| File | Shows |
|---|---|
| `state.json` | The source of truth the agent resumes from |
| `footprint-map.md` | Where the data was found |
| `removal-log.md` | Every action, in order, with proof file names |
| `progress.md` | Counts (computed from state.json), what is waiting on the user, next steps |
| `approvals.md` | The approval batch the rescan queued |
