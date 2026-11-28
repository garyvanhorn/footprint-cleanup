# Contributing

Thanks for helping. The most useful contributions are broker fixes: opt-out pages move, merge and disappear all the time.

## Ground rules

- **No real personal data, ever.** Not your own, not anyone's. No names, addresses, phone numbers, emails (other than `example.com`, `example.net`, `example.org` or `.example` domains), screenshots of real listings, or real listing URLs. `scripts/privacy-scan.sh` runs in CI and fails on common patterns.
- **Keep the safety limits.** Pull requests that let the agent type passwords or ID numbers, upload IDs, pay, solve CAPTCHAs, follow email links, or act without approval will not be merged.
- **Our own words.** Write templates and instructions yourself; do not paste text from other removal guides or paid services.
- **Plain language.** Short sentences, concrete steps.

## Fixing or adding a broker

1. Edit `skills/footprint-cleanup/brokers.json`. Fields:
   - `id`: lowercase, no spaces, unique
   - `domain`: the broker's own domain; `opt_out_url` must be on it (or a subdomain)
   - `redirects_to`: set only when the brand hands off to a parent's portal on another domain
   - `category`: `people_search`, `marketing_broker`, `risk_broker`, `suppression_portal`, `registry_tool`, `credit_marketing`, `mail_marketing`, `phone_marketing`
   - `parent`: the owning company's name when several brands share one opt-out, else `null`
   - `priority`: 1 (big, high exposure), 2, or 3
   - `method`: `web_form`, `email`, `account_required`, `phone`, `mail`
   - `needs`: any of `listing_url`, `email_verification`, `phone_call`, `phone`, `captcha`, `account`, `address`
   - `typical_days`: days from submission to removal, from experience or the broker's own statement
   - `notes`: anything that trips people up (upsells, ID requests, verification calls)
2. Run the checks:

```bash
node scripts/check-brokers.mjs --write
```

```bash
node scripts/build-csv.mjs
```

```bash
sh scripts/privacy-scan.sh
```

3. In the pull request, say how you confirmed the opt-out page (visited it on what date, what it asked for). Never include what you typed into it.

`check-brokers.mjs` reports `bot_blocked` for pages behind bot protection (403). That usually means the page exists and a person in a browser gets through; confirm by hand.

## Templates and legal notes

Changes to `references/legal-deadlines.md` or `templates/legal/` should cite the statute section or the regulator's page in the pull request. We keep the summaries short and conservative.

## Reporting a security or privacy problem

If you find a way the instructions could lead an agent to leak data or act without approval, open an issue titled "Safety:" without including any personal data, or contact GVX Digital through gvxdigital.com/contact.
