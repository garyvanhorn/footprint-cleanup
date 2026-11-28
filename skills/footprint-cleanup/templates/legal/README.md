# Request templates

Fill the `{{PLACEHOLDERS}}` from `state.json`. Give only what the company needs to find the person's record: name, the email or phone they used with that company, and city/state. Never add an SSN, a full date of birth, an ID number, an ID image or a password. If a company replies asking for one, stop and ask the user.

| File | Use it for | Deadline to track |
|---|---|---|
| `generic-deletion-request.md` | Any US company, any state, including states with no privacy law | None by law; follow up at 45 days |
| `us-state-deletion-request.md` | Residents of a state with a comprehensive privacy law (see `references/legal-deadlines.md`) | The state's response period |
| `ccpa-deletion-request.md` | California residents: delete | 45 days (+45) |
| `ccpa-opt-out-request.md` | California residents: stop sale/sharing, limit sensitive data | 15 business days |
| `access-request.md` | Find out what a company holds before deciding | The state's or GDPR's period |
| `gdpr-erasure-request.md` | EU/EEA/UK residents, or companies established there | 1 month (+2) |
| `account-deletion-request.md` | Companies with an account but no self-serve delete | Per the law used |
| `follow-up.md` | Deadline passed with no answer | 14 days after sending |
| `appeal.md` | A refusal in a state with an appeal right | The state's appeal period |
| `regulator-complaint.md` | Missed appeal deadline, refusal you think is wrong, repeated re-listing | None; record the filing |

Send each request to the privacy contact the company publishes in its own privacy policy, on its own domain. Every request needs the user's approval in `approvals.md` first.
