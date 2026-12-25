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
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Never equate raw public upvote count with roadmap priority; pair forum votes with support-ticket frequency and account impact, and require problem-context before accepting solution requests.
- Reserve `Planned` strictly for committed items with a target release window, and batch-close `Not Planned` requests with a crisp architectural rationale rather than silent stale-bot auto-closes.
- **Feature Request Merge Dedup Voter Notification Loss**: When consolidating duplicate community feature request threads, merging items without migrating subscriber votes drops user notification triggers upon feature release; transfer all upvotes and subscriber IDs to the canonical request entry.
- **Unstructured Beta Feedback Buried in Chat Channels**: Collecting beta tester bug reports in an unstructured chat channel without issue tracking or a triage SLA causes critical regressions to be lost and discourages testers. Route feedback into structured forms and publish weekly triage updates.
- Locking duplicate community posts with a curt closed message without pasting the canonical tracking thread link leaves contributors guessing whether their idea was rejected or merged. Always link the active parent thread and briefly confirm how their report strengthens prioritization.
- Mixing cosmetic feature wishes, onboarding questions, and production crashes inside one flat untagged queue forces maintainers to scan hundreds of posts before spotting critical regressions. Separate issue types with mandatory intake labels and route severity-high bugs straight to on-call triage.
- Allowing duplicate feature requests to accumulate unmerged fractures community votes and distorts roadmap demand ranking. Merge duplicates into one canonical ticket while preserving subscriber notifications.
- Allowing users to submit near-duplicate feature requests without merge tooling splits upvotes across separate threads and hides true demand; deduplicate weekly by merging synonyms and preserving combined vote counts.
- Prompt submitters with matching existing threads before creating a new feature request issue. Fragmenting votes across five duplicate tickets obscures real aggregate community demand.
- Publish clear triage statuses and scheduled review windows for community feature requests, including explicit won't-fix explanations. Leaving high-vote requests silent for months signals apathy and discourages future bug reports or pull requests.
- Leaving public feedback boards without merge workflows lets duplicate tickets split user votes across multiple entries, causing high-demand capabilities to rank below minor well-worded requests. Triage incoming submissions regularly and merge duplicates while preserving requester counts.
- Combining loosely related threads that actually demand opposite UX defaults inflates votes behind one misleading ticket title. Verify underlying user intent before merging duplicate feature threads.
- Silently archiving or bulk-closing popular community requests without a brief rationale drives cynical disengagement and stops users from submitting actionable bugs. Post concise status tags and plain explanations for declined items explaining strategic focus.
- Weight community upvote boards by verified active account segments and strategic fit rather than sorting strictly by raw vote totals. Public upvote lists amplify niche power-user requests while masking broader onboarding pain points.
- Closing user-submitted bug reports or feature ideas with zero rationale signals indifference and dries up future community input. Leave a brief respectful status note explaining why an item is declined or merged.
- Closing popular user feature requests silently without explaining why they were declined erodes trust and invites repeated duplicate posts; post a brief transparent rationale referencing roadmap focus when marking requests wont-fix.
- Building solely the highest-upvoted public forum items rewards power users chasing niche power-tools while neglecting silent majority activation blockers. Segment feedback by customer tier, revenue impact, and problem frequency instead of relying on raw upvote totals.
- Reviewing only the first page of a high-volume feedback board ordered by recent votes systematically hides high-severity minority issues and older blocking bugs beyond the pagination cutoff. Slice triage queues by severity tags, customer tier, and age windows rather than top-page rank alone.
- Triage dashboards that load only the top 100 voted threads silently bury newly filed regression reports sitting at one vote. Add a separate chronological intake queue filtered by severity tag so low-vote defects are reviewed daily.
- Defaulting newly submitted bug reports or feature ideas to public boards exposes customer identifiers, screenshots, or internal configurations when users overlook privacy settings. Keep initial intake private by default or add an explicit pre-publish redaction prompt before public listing.
- Running an English-only feedback intake board silently filters out bug reports and feature needs from international regions and skews roadmap priorities. Provide localized intake categories or automated translation tagging while preserving original-language submissions for review.
- Closing requested features as shipped in release notes without directly notifying the thread participants teaches users that submitting feedback has zero payoff and suppresses future reports; automate status-change notifications linking directly to the released feature documentation.
- When triage workflows flip a feature request to shipped while the change is still behind a partial rollout flag, notified users fail to find the feature and lose trust. Use an intermediate rolling-out status and trigger final shipped notifications only after general availability completes.
- Combining strict per-user vote cooldowns with automated duplicate merges blocks users from transferring votes onto the canonical thread. Exempt merge-triggered vote migrations from rate limits and preserve voter timestamps.
- When incoming requests exceed triage capacity without auto-expiry or intake caps, popular posts sit unacknowledged for years and contributors stop reporting real issues. Set a strict intake window, auto-archive inactive threads after ninety days, and publish the review cadence.
- Prioritizing community feedback solely by popularity scores delays mandatory accessibility or privacy updates required in specific jurisdictions. Tag compliance-driven requests with a dedicated regulatory lane that bypasses public voting queues.
- When product teams reverse a previously declined feature request and ship it later without referencing the prior decision or new constraints, contributors lose trust in roadmap transparency and hesitate to report blockers. Link the original closed thread and summarize what changed when updating status.
- Leaving the intake form visibility option defaulted to public causes users submitting urgent vulnerability or billing reports to expose private details on a searchable board. Default sensitive intake categories to private triage queues and require explicit opt-in before publishing.
- Scoring community feedback boards using cumulative lifetime votes lets obsolete requests outrank urgent current regressions. Apply a rolling recency decay window and separate active-release customer demand from multi-year archival counts.
