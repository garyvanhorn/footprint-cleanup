# Hardening what is kept

For each kept account, and for the person's main accounts (email, phone, Apple/Google/Microsoft, bank-adjacent services), work through these. You can open settings pages and read what is set. Any change needs the user's OK; anything involving a code, a QR secret, a recovery key or an ID is done by the user.

Record each item in `state.json` under `hardening` with `item`, `account`, `status` (`done`, `skipped`, `user_to_do`), and the date.

## 1. Alias email

Give each kept company its own forwarding alias so a future leak can be traced and cut off without changing the real address.

Options (the user picks one): Apple Hide My Email (iCloud+), Firefox Relay, DuckDuckGo Email Protection, SimpleLogin or Proton Pass aliases, Fastmail masked email, or a catch-all on a domain the user owns.

Steps per company: create an alias (user's OK), change the account's email on the company's own settings page (sign in through the password manager), confirm the change through the scam checks, update the password manager entry's username (the user does this if the manager needs a password re-entry), record the alias in `state.json` (the alias address is fine to store; it is not a secret).

## 2. Connected apps and OAuth grants

Review and revoke grants on:

- Google: myaccount.google.com/connections
- Microsoft: account.live.com/consent/Manage
- Apple: Settings > [name] > Sign in with Apple (on device), or account.apple.com
- Meta: Facebook Settings > Apps and websites
- X: Settings > Security and account access > Apps and sessions
- GitHub: github.com/settings/applications
- LinkedIn: Settings > Data privacy > Permitted services
- Amazon: Your Account > Login with Amazon
- Slack, Dropbox, Notion, Zoom and any work tools the user names: their "connected apps" or "integrations" page

Also review active sessions and signed-in devices on the same pages; sign out any the user does not recognize.

## 3. Permissions

- Phone: location (prefer "while using"), contacts, photos, microphone, camera, Bluetooth and local network, per app. Remove permissions from apps not used in 3 months.
- Browser: site permissions for notifications, location, camera, microphone. Remove extensions the user does not recognize or use.

## 4. Ad tracking

- **Global Privacy Control**: on in the browser (built into Brave, DuckDuckGo and Firefox settings; an extension in others). In many US states this is a legal opt-out of sale and targeted ads.
- Google: My Ad Center, personalized ads off; Web & App Activity and YouTube history auto-delete set to 3 months.
- Meta: Accounts Center > Ad preferences; "Ads about Meta", partner activity off.
- Amazon: Advertising preferences, interest-based ads off.
- Microsoft: account.microsoft.com/privacy/ad-settings, off.
- iPhone: Settings > Privacy & Security > Tracking, "Allow Apps to Request to Track" off; Apple Advertising, personalized ads off.
- Android: Settings > Privacy > Ads, delete advertising ID.
- Smart TVs and cars: viewing-data (ACR) and connected-car data sharing off, where the user owns one.

## 5. Two-factor authentication

For every kept account that offers it, check whether 2FA is on and which kind. Preferred order: passkey or hardware key, then an authenticator app, then SMS (better than nothing). The user does the enrollment and stores recovery codes in the password manager. You record which accounts have it and which do not.

Also ask the mobile carrier for a port-out PIN or number lock (the user does this; it stops SIM-swap attacks).

## 6. Breach checks

- Search each email address on **Have I Been Pwned** (haveibeenpwned.com). Record each breach name and date in `state.json` under `breaches`. Optionally sign the address up for notifications (the user's OK; it sends a verification email, which goes through the scam checks).
- Use the password manager's own security report (1Password Watchtower, Bitwarden reports, Apple Passwords security recommendations, Google Password Checkup) for reused, weak and breached passwords. Never type a password into a website to check it.
- For each breach, the action is: change that site's password through the password manager, turn on 2FA, and if the site is no longer needed, move it to `delete`.

## 7. Credit and identity (United States)

- **Credit freezes** at Equifax, Experian and TransUnion: free, and the strongest protection against new-account fraud. They need an SSN, so the user does them. You open the pages and record when each is done.
- Optional extra freezes: Innovis, ChexSystems (bank accounts), NCTUE (utility and phone accounts).
- IRS Identity Protection PIN (irs.gov/ippin): stops someone filing taxes in the person's name. The user does it.
- OptOutPrescreen: see `legal-deadlines.md`.
