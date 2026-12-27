---
id: operations-and-logistics/community-and-moderation/feedback-triage-and-feature-requests
pillar: operations-and-logistics
subdomain: community-and-moderation
tags: [feedback, triage, feature-requests, roadmap, product-ops]
file_types: ["*.json", "*triage*", "*roadmap*", "*template*"]
---
# Domain Playbook: Feedback Triage and Feature Requests

*Covers: Community feedback intake, bug vs. feature splitting, duplicate clustering, vocal-minority weighting, and "close-the-loop" status comms.*

## Map
- **Bug vs. Feature vs. Support Split:** Route broken behavior to Bug Triage, "how do I?" to Support/Docs, and capability asks to Feature Intake before scoring priority.
- **Problem-First Template:** Require requests to state `Current Workflow + Pain/Workaround + Impact` rather than bare solution demands ("Add button X").
- **Duplicate Merging & Signal Aggregation:** Maintain one canonical thread per underlying problem so 40 scattered mentions consolidate into measurable demand instead of fragmenting votes.
- **Weighted Signal vs. Raw Upvote Count:** Combine community upvotes with customer segment, churn/revenue impact, support ticket volume, and strategic fit—never treat public voting as a binding democracy.
- **Close-the-Loop Status Hygiene:** Define clear states (`Under Review`, `Planned`, `In Progress`, `Shipped`, `Not Planned + Rationale`) with automated requester notifications on transitions.

## Simulate
- **Vocal-Minority Distortion Check:** Compare top 10 upvoted public forum requests against actual support ticket volume and churn exit surveys: expose hobbyist edge-case requests dominating public boards while silent enterprise blockers go unlogged.
- **Duplicate-Intake Compression Test:** Submit the same request phrased 3 different ways ("dark theme", "night mode", "OLED black UI"): verify intake search suggests existing canonical thread *before* posting and moderators can merge duplicates without losing attached context/votes.
- **Triage Volume & Staleness Math:** Compare `Weekly New Requests` vs. `PM Triage Hours`: flag if > 50 requests/week arrive with zero dedicated triage owner (guarantees a 6-month graveyard of "New / Untriaged" posts).
- **Decline ("Won't Do") Comms Walkthrough:** Trace declining a popular top-5 upvoted feature that conflicts with product security or simplicity: verify a respectful, rationale-backed public response ships rather than silently ghosting or deleting the thread.
- **Shipped-Feature Notification Loop:** Mark a 14-month-old request as `Shipped`: verify all 85 subscribers/commenters receive a release note link and exact instructions on how to enable it.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Public upvote tyranny | Product roadmap strictly builds top-voted forum items | Bloated settings panel serves loudest 2% power users while core UX suffers |
| Write-only suggestion box | 1,200 requests sit in "Needs Review" for 18 months | Community realizes nobody reads the board and stops sharing real pain points |
| Solution-only requests | Tickets say "Support GraphQL" with no context | Team builds wrong abstraction because underlying reporting need wasn't captured |
| Fragmented duplicate sprawl | 14 separate threads ask for "CSV export" | True demand looks tiny (3 votes each); search and triage become unusable |
| Silent "Won't Fix" closures | Bot auto-closes stale 90-day requests with no human reply | Most loyal users feel ignored and vent publicly on social media |
| Unlinked support-ticket pain | Support hears same complaint 60x/month in Zendesk, never logs | Feedback board misses highest-severity friction felt by non-forum users |
| Shipped-without-telling | Requested feature launches in v2.4; forum thread stays "Planned" | Users keep complaining for months about a feature that already exists |

## Edge Cases
- **Brigaded upvote spike:** External Discord or subreddit links to a single feature request, artificially spiking votes by 300 in an hour.
- **Customer-PII / NDA leak in public board:** Enterprise user attaches an internal error log or proprietary schema screenshot to a public feedback portal.
- **Bug disguised as feature request:** User politely asks for a "Force Refresh button" when the actual root cause is a broken caching bug.
- **Premature "Planned" promise:** PM tags a speculative idea `Planned` without a target quarter; users treat it as a contractual delivery commitment for 2 years.
- **Compromised / spam feedback portal:** Unauthenticated public board fills with SEO backlinks in fake "feature request" titles.

## Personas
- **Passionate Power User:** Wants 12 advanced toggles and campaigns hard in comments; tests vocal-minority weighting and polite scope boundaries.
- **Silent Churning Admin (Non-Forum User):** Files 2 support tickets and cancels silently; tests CRM/support ticket linking into feedback aggregation.
- **Time-Starved Product Manager:** Has 60 minutes/week for triage; tests duplicate-merge tooling, problem-first forms, and clear status definitions.
- **First-Time Requester:** Searches quickly before posting; tests auto-suggest deduplication and clear feedback-vs-bug routing.
- **Customer Success / Support Rep:** Needs to log customer pain on a call in 20 seconds; tests lightweight internal proxy-vote tagging.

## Line-Level & Implementation Checks
- **Problem-First Intake Fields:** Verify feature request template requires `Current Workflow`, `Pain / Workaround`, and `Impact` fields—not a bare title/solution box.
- **Strict Status Enum & Window:** Confirm roadmap/triage schema uses explicit states (`Under Review`, `Planned`, `In Progress`, `Shipped`, `Not Planned`) and every `Planned` item has a target quarter/release window.
- **Weighted Priority Score:** Check scoring formula weights `support_ticket_count`, `customer_segment`/`ARR_impact`, and `strategic_fit` rather than sorting purely by raw `upvotes`.
- **Duplicate-Merge Preservation:** Verify triage workflow merges duplicate threads into one canonical ID while preserving combined `vote_count` and `subscriber_list`.
- **Triage Capacity & Staleness SLA:** Check backlog CSV/export for any item in `Under Review` / `Needs Triage` older than `30 days` without an assigned `triage_owner`.
- **Rationale on `Not Planned`:** Confirm closure macros for `Not Planned` require a non-empty `rationale` field (never silent stale-bot auto-close).

## Verification Commands
```bash
# Flag Planned roadmap items missing a target release window or TBD entries
rg -n "TBD|TODO|Planned.*(unscheduled|no eta)" *roadmap* *triage* *.md 2>/dev/null || true

# Find untriaged feedback rows older than 30 days or missing an owner
python3 -c 'import csv,sys; r=list(csv.DictReader(open(sys.argv[1]))); bad=[x["id"] for x in r if x.get("status") in ("New","Needs Review") and not x.get("owner")]; print("Unowned triage items:", bad)' <target_file>
```
## Learned Edge Cases
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- Reserve `Planned` strictly for committed items with a target release window, and batch-close `Not Planned` requests with a crisp architectural rationale rather than silent stale-bot auto-closes.
- Prioritizing community feedback solely by popularity scores delays mandatory accessibility or privacy updates required in specific jurisdictions. Tag compliance-driven requests with a dedicated regulatory lane that bypasses public voting queues.
- Mixing cosmetic feature wishes, onboarding questions, and production crashes inside one flat untagged queue forces maintainers to scan hundreds of posts before spotting critical regressions. Separate issue types with mandatory intake labels and route severity-high bugs straight to on-call triage.
- **Unstructured Beta Feedback Buried in Chat Channels**: Collecting beta tester bug reports in an unstructured chat channel without issue tracking or a triage SLA causes critical regressions to be lost and discourages testers. Route feedback into structured forms and publish weekly triage updates.
