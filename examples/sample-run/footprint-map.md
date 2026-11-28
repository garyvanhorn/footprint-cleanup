# Footprint map

Run: sample-2026-01 · Updated: 2026-02-10 (rescan)
Counts come from state.json. The sample is trimmed: a real run lists every broker searched.

## Summary

| Source | Companies found | Searched |
|---|---|---|
| Inbox (sign-ups, receipts, subscriptions) | 4 | 1 mailbox, 2 addresses, 2016–2026 |
| Password manager | 2 (both also in inbox) | Login entries by domain only |
| Connected apps / OAuth | 1 | Google |
| Data brokers and people-search sites | 6 from brokers.json, 1 named by the user | Priority 1 entries |

## Inbox
| Company | Domain | Evidence | First seen | Last seen | Decision |
|---|---|---|---|---|---|
| Northwind Meal Kits | northwind-meals.example | receipt | 2022-09-14 | 2023-06-02 | delete |
| Bluefin Hobby Forum | bluefin-forum.example | signup | 2015-03-09 | 2017-08-21 | delete |
| Cedar Credit Union | cedar-cu.example | security alert | 2019-02-01 | 2026-01-08 | keep |
| Trailhead Outfitters | trailhead-shop.example | receipt | 2025-05-30 | 2025-05-30 | undecided |

## Password manager
| Company | Domain | Also in inbox? | Decision |
|---|---|---|---|
| Northwind Meal Kits | northwind-meals.example | yes | delete |
| Cedar Credit Union | cedar-cu.example | yes | keep |

## Connected apps and OAuth grants
| App | Granted on | Access | Last used | Decision |
|---|---|---|---|---|
| Quizzly | Google | name, email, profile photo | 2021-11-20 | revoke |

## Data brokers and people-search sites
| Site | Found | Matched fields | Proof | Decision |
|---|---|---|---|---|
| Spokeo | yes | name, age, city, relatives | 2026-01-10_spokeo_listing.png | opt_out |
| Whitepages | yes (re-listed 2026-02-10) | name, age, city | 2026-02-10_whitepages_relisted.png | opt_out |
| PeopleConnect (Intelius, TruthFinder, Instant Checkmate) | yes | name, city | 2026-01-10_peopleconnect_listing.png | opt_out |
| Radaris | yes | name, city, phone | 2026-02-10_radaris_still_listed.png | opt_out |
| FastPeopleSearch | yes | name, age, city | 2026-01-10_fastpeoplesearch_listing.png | opt_out |
| PeopleScope (named by user) | yes | name, city | 2026-01-10_peoplescope_listing.png | opt_out |
| Acxiom | unclear (no public listing) | — | — | opt_out + Colorado deletion request |
