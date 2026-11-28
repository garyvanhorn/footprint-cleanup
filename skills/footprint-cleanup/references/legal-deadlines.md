# Which law applies, and the deadlines

This is a working summary for tracking requests, not legal advice. Laws change and get amended; before relying on a deadline in a dispute, check the current statute or the regulator's page. Last reviewed: 2026-11.

## Picking the law

Use the law of where the **person lives**, not where the company is. If more than one could apply (a California resident writing to an EU company), cite the strongest that plausibly applies and say so in the letter. If the person's state has no comprehensive privacy law, send the generic request anyway (`templates/legal/generic-deletion-request.md`): many companies honor deletion requests from every US resident, and the request still creates a record.

Most US state laws cover companies above a size or data-volume threshold, and exempt some data (for example data covered by banking or health privacy laws). A company may answer that it is exempt; record that as `refused_by_company` with its reason.

## United States: comprehensive state privacy laws

Response deadline = time to act on the request after receiving it. Almost all allow one extension of the same length "when reasonably necessary", with notice to the consumer inside the first period.

| State | Law | In effect | Response | Extension | Appeal to company |
|---|---|---|---|---|---|
| California | CCPA as amended by CPRA | 2020 / 2023 | 45 days (acknowledge in 10 business days; opt-out of sale/share in 15 business days) | +45 | No formal appeal; complain to CalPrivacy or the Attorney General |
| Virginia | VCDPA | 2023-01-01 | 45 days | +45 | Yes |
| Colorado | CPA | 2023-07-01 | 45 days | +45 | Yes |
| Connecticut | CTDPA | 2023-07-01 | 45 days | +45 | Yes |
| Utah | UCPA | 2023-12-31 | 45 days | +45 | No |
| Texas | TDPSA | 2024-07-01 | 45 days | +45 | Yes |
| Oregon | OCPA | 2024-07-01 | 45 days | +45 | Yes |
| Montana | MCDPA | 2024-10-01 | 45 days | +45 | Yes |
| Iowa | ICDPA | 2025-01-01 | 90 days | +45 | Yes |
| Delaware | DPDPA | 2025-01-01 | 45 days | +45 | Yes |
| Nebraska | NDPA | 2025-01-01 | 45 days | +45 | Yes |
| New Hampshire | NHPA | 2025-01-01 | 45 days | +45 | Yes |
| New Jersey | NJDPA | 2025-01-15 | 45 days | +45 | Yes |
| Tennessee | TIPA | 2025-07-01 | 45 days | +45 | Yes |
| Minnesota | MCDPA | 2025-07-31 | 45 days | +45 | Yes |
| Maryland | MODPA | 2025-10-01 | 45 days | +45 | Yes |
| Indiana | ICDPA | 2026-01-01 | 45 days | +45 | Yes |
| Kentucky | KCDPA | 2026-01-01 | 45 days | +45 | Yes |
| Rhode Island | RIDTPPA | 2026-01-01 | 45 days | +45 | Yes |

Where an appeal exists, the company must tell the consumer how to appeal when it refuses, and must answer the appeal within a set period (commonly 45 or 60 days, depending on the state). If the appeal is denied, the consumer can complain to the state Attorney General; the appeal template says so.

**Universal opt-out signals.** California, Colorado, Connecticut, Texas, Oregon, Montana, Delaware, New Hampshire, New Jersey, Minnesota, Maryland and others require businesses to honor a browser opt-out signal such as Global Privacy Control (GPC). Turning on GPC (Phase 4) is a standing opt-out of sale and targeted ads on every site the person visits.

**Authorized agents.** California and several other states let a consumer use an authorized agent. If you are acting for a client, the client signs a written authorization; the company may still ask the consumer to verify directly.

## California data brokers: the Delete Act and DROP

California's Delete Act created a single request platform run by the California Privacy Protection Agency (CalPrivacy), called DROP (Delete Request and Opt-out Platform). A California resident submits one request, and every data broker registered in California must process it. Residents could start submitting in January 2026; registered brokers had to begin processing in August 2026 and must check the platform again at least every 45 days, which also covers re-collection.

- Use it first for California residents, then still check people-search sites one by one, because some sites are not registered or match on fields DROP does not send.
- Record it as one action with `method: drop` and note its submission ID in `confirmation`.
- The California data broker registry (on CalPrivacy's site) lists registered brokers and their contact details; it is a good source for brokers missing from `brokers.json`. Vermont, Texas and Oregon run broker registries too.

## Other US tools worth using

- **OptOutPrescreen** (optoutprescreen.com): stops prescreened credit and insurance offers from the credit bureaus, for 5 years online or permanently by mail. The permanent option needs a signed form; the user does it.
- **DMAchoice** (dmachoice.org): reduces marketing mail from member companies. It may charge a small fee; never pay without the user deciding.
- **National Do Not Call Registry** (donotcall.gov): free, for phone numbers.

## European Union, EEA and United Kingdom: GDPR and UK GDPR

| Right | Article | Deadline |
|---|---|---|
| Erasure ("right to be forgotten") | 17 | 1 month from receipt |
| Access | 15 | 1 month |
| Object to processing, including all direct marketing | 21 | 1 month (direct marketing objection is absolute) |
| Restriction | 18 | 1 month |

The controller can extend by **two further months** for complex or numerous requests, but must tell the person within the first month, with reasons (Article 12(3)). Requests are free unless "manifestly unfounded or excessive". If the company does not respond or refuses, the person can complain to their national data protection authority (in the UK, the ICO).

## Other places (brief)

- **Canada**: PIPEDA access requests, 30 days (+30 with notice). Quebec's Law 25 adds deletion and de-indexing rights, 30 days.
- **Brazil**: LGPD, 15 days for a full response.
- **Australia**: Privacy Act, access within 30 days for government agencies and a "reasonable period" (usually read as 30 days) for businesses.

## Tracking rules

- `deadline` = received date (or sent date if receipt is unknown) + response days. Use calendar days.
- When a company announces an extension, record `extended_to` and the reason.
- `follow_up_at` = deadline + 3 days. Follow up once with `templates/legal/follow-up.md`.
- After a second missed deadline (or a refusal you think is wrong), offer `templates/legal/appeal.md` (if the state has appeals) or `templates/legal/regulator-complaint.md`.
- Keep the company's replies' message IDs in the action's `responses` list.
