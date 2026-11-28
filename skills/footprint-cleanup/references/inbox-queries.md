# Inbox queries for mapping a footprint

Run these in each mailbox the user allowed. Gmail syntax is shown; the Outlook and IMAP equivalents are similar (search on subject and body text). Search all mail, including archived and spam folders, for the last 10 years unless the user limits it.

Record **one company row per distinct sender domain**, not one per message. Keep the earliest and latest dates and one message ID as evidence. Do not save email bodies.

## Sign-ups and accounts

```
subject:(welcome OR "verify your email" OR "confirm your email" OR "confirm your account" OR "activate your account")
subject:("your account" OR "account created" OR "thanks for signing up" OR "thanks for joining")
subject:("password reset" OR "reset your password" OR "new sign-in" OR "new login" OR "security alert")
```

Password reset and new-sign-in alerts are strong evidence that an account still exists.

## Purchases and receipts

```
subject:(receipt OR "order confirmation" OR "your order" OR invoice OR "payment received" OR "has shipped")
```

## Subscriptions and recurring charges

```
subject:(subscription OR "your plan" OR renewal OR "will renew" OR "trial ends" OR "membership")
"cancel anytime" OR "manage your subscription"
```

Flag anything that looks like an active paid subscription. Cancelling a paid plan is a separate approval item and comes before deleting the account.

## Newsletters and marketing

```
unsubscribe -subject:(receipt OR order)
category:promotions
```

Unsubscribing is low-risk but still uses links: use the mail client's built-in unsubscribe (Gmail's "Unsubscribe" button next to the sender) where available, with the user's OK for the batch. Do not click unsubscribe links in the body.

## Data broker and people-search contact

```
from:(spokeo.com OR whitepages.com OR beenverified.com OR intelius.com OR mylife.com OR radaris.com)
"opt out" OR "opt-out" OR "remove your information" OR "suppression"
```

Earlier opt-outs show up here; record them so they are not repeated.

## Counting

Report counts as distinct sender domains, per category, from the rows you recorded. If a search hits a result limit, say the count is partial and how many pages were read.
