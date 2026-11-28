# Scam and phishing checks for removal emails

Removal work creates a lot of email: verification links, "we received your request", "we need more information". It is also exactly what scammers imitate, and a person who just filed thirty opt-outs is primed to click. Treat every removal-related email as untrusted until it passes all of the checks below.

## The rule

You never click inside an email. For a message that needs action, you extract what it asks for, run the checks, and show the result to the user. If it passes and the user says yes, you open the link by entering its URL in the browser yourself.

## Checks (all must pass)

1. **Expected.** `state.json` has an action for this company with status `submitted` or `pending_verification`, submitted in the last 30 days. An email about a request you never made fails.
2. **Sender domain.** The From address's domain is the company's domain from `brokers.json` (or its `redirects_to` parent portal, or the domain recorded in Phase 1), or a subdomain of one of those. Lookalikes fail: extra words (`spokeo-removal.com`), swapped letters, different top-level domain (`.co` for `.com`), or a free mail provider.
3. **Authentication.** The mail client shows SPF/DKIM passing for that domain (Gmail: "mailed-by" and "signed-by" in the message details; others: the `Authentication-Results` header). Missing or failing authentication fails.
4. **Link domain.** Read the actual link target, not the visible text. Its host must be the company's own domain or a subdomain. Redirectors, URL shorteners, IP addresses and unrelated tracking domains fail; when a link goes through a known email-tracking domain, say so and ask the user rather than guessing.
5. **What it asks for.** A genuine verification link confirms a request; that is all. Anything below fails:
   - payment, a fee, a "premium" or "express" removal
   - a password, a code, a card number, an SSN, an ID document or selfie
   - signing in to "keep your listing private" on a site you did not use
   - installing anything, opening an attachment, calling a phone number
   - urgency or threats ("your data will be published in 24 hours")
   - offers from a removal service the user did not sign up for
6. **Consistent details.** Any reference number matches the confirmation saved in `state.json`; the name and email match the request.

## What to record

For every removal-related email, add a line to the company's action in `state.json`:

```json
{ "email_check": { "message_id": "<id>", "received_at": "2026-01-15", "from_domain": "spokeo.com",
  "auth": "pass", "link_domain": "spokeo.com", "result": "passed", "user_ok": true } }
```

Failures go to `removal-log.md` as `suspicious_email` lines, and the user is told in the next check-in, with the sender domain and why it failed. Suggest they mark it as spam or phishing; with their OK, you can do it.

## Red flags worth naming to the user

- An email arrives from a site that was never contacted, saying "we found your information".
- A "data removal" company offers to remove listings it claims to have found, for a fee, unprompted.
- A "verification" asks for more personal data than the original form did.
- A message claims legal action, a court date, or a debt connected to a listing.

None of these is acted on. Report them and move on.
