---
id: operations-and-logistics/workflows-and-processes/procurement-and-expense-workflows
pillar: operations-and-logistics
subdomain: workflows-and-processes
tags: [procurement, expenses, vendors, approvals, renewals]
file_types: ["*.xlsx", "*.yaml", "*.yml", "*procurement*", "*expense*", "*renewal*", "*po*"]
---
# Domain Playbook: Procurement and Expense Workflows

*Covers: Purchase requests, vendor onboarding, security/legal review gates, PO-to-invoice matching, and SaaS renewal governance.*

## Map
- **Spend Tier & Approval Matrix:** Verify clear dollar thresholds (e.g., `< $500` manager, `$500–$10k` budget owner, `> $10k` Finance + Legal) plus annual vs. monthly contract valuation rules.
- **Parallel vs. Serial Vendor Review:** Check whether Security, Legal, Privacy/DPA, and Finance run in parallel once intake passes completeness, avoiding 6-week sequential queues.
- **3-Way Match & PO Discipline:** Confirm Purchase Order -> Receipt/Delivery Confirmation -> Vendor Invoice reconciliation before payment release.
- **Duplicate & Shadow-SaaS Check:** Verify intake checks existing vendor directory/SSO inventory before onboarding redundant tools.
- **Renewal & Cancellation Calendar:** Map auto-renewal notice windows (`T-60d` / `T-30d`) with named business owners so unused contracts do not silently renew.

## Simulate
- **Threshold Splitting (Structuring) Audit:** Test whether a $12,000 purchase can be split into three $4,000 invoices or monthly $1,000 card charges to evade Finance/Security review; enforce cumulative 12-month vendor spend checks.
- **Lead-Time & Critical-Path Math:** Sum `Intake (2d) + Security/DPA (10d) + Legal Redlines (10d) + PO/Payment Setup (5d) = 27 business days`. Flag any project plan assuming a new enterprise vendor goes live in 5 days.
- **Auto-Renewal Trap Simulation:** Trace a contract with a 60-day cancellation notice window: verify alerts fire at `T-90d` and `T-75d` (not `T-30d` when the window has already closed!).
- **Invoice Discrepancy Trace:** Inject an invoice with +15% overage, missing PO number, and changed bank routing details; verify out-of-band callback verification blocks BEC (Business Email Compromise) wire fraud.
- **Employee Offboarding Card Check:** Simulate a departing team lead whose corporate card pays for 9 critical SaaS tools (DNS, cloud, Zapier); verify central billing ownership prevents service shutoff.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Split-invoice threshold dodge | Requester breaks $15k deal into 3x $5k bills | Unauthorized spend and unvetted data-processing risk slip past controls |
| Late-alert renewal calendar | Reminder set for contract end date instead of notice cutoff | Company locked into unwanted 12-month auto-renewal ($20k+ waste) |
| Personal card on prod infra | Core DNS/cloud billed to one founder's card | Card expiration or offboarding takes down production infrastructure |
| Serial gate waterfall | Finance waits for Legal who waits for InfoSec | Simple $2k SaaS purchase takes 8 weeks, missing project launch |
| Unverified bank-change email | Vendor emails "new ACH details" from lookalike domain | Wire transfer sent to attacker with zero out-of-band phone verification |
| Missing receipt confirmation | AP pays invoice purely because PO existed | Company pays in full for undelivered services or partial hardware shipments |
| Orphaned expense categories | 40% of SaaS spend tagged "Misc Software" | Finance cannot spot duplicate tools or forecast departmental burn |

## Edge Cases
- **Free trial -> paid auto-conversion:** Engineer enters corporate card for "14-day free trial" with PII uploaded, bypassing Security review entirely.
- **Currency & FX fee drift:** Vendor bills in EUR/GBP while budget cap is tracked in USD, breaching approval limit after FX swings.
- **Scope creep via SOW change order:** Initial $8k PO passes low-tier review, then three $4k change orders push total spend to $20k without re-review.
- **Sole-source emergency exception:** Urgent security/outage vendor cannot wait 3 weeks; lacks a bounded 30-day interim waiver + mandatory post-audit.
- **Vendor acquisition / subprocessor change:** Approved vendor gets acquired and changes data residency without triggering re-review.

## Personas
- **Impatient Department Head:** Wants software live tomorrow for a campaign; tests emergency fast-track boundaries and Security waiver rules.
- **Fraudulent Invoice Attacker:** Sends convincing PDF with updated ACH routing from a typo-squatted domain; tests AP callback verification.
- **Budget-Stretching Requester:** Tries to classify an annual $18k commitment as "$1.5k/mo operating expense"; tests annualized contract valuation.
- **Departing SaaS Admin:** Leaves with 6 corporate-card subscriptions under personal login; tests billing transfer during offboarding.
- **External Financial Auditor:** Samples 20 disbursements; tests 3-way match evidence, approval timestamps, and conflict-of-interest checks.

## Line-Level & Implementation Checks
- **Annualized Spend & Cumulative Structuring Check**: Verify approval thresholds evaluate annualized commitment (not monthly installment) and aggregate 12-month spend per vendor to catch split-invoice structuring.
- **Parallel Review Routing**: Confirm Security/DPA, Legal, and Finance gates trigger in parallel after intake completeness rather than serial waterfalls.
- **3-Way Match & Overage Tolerance**: Check AP workflow rules require PO + Receipt/Delivery Confirmation + Invoice match, flagging any `> 0%` price/quantity variance or missing PO.
- **Out-of-Band Bank/ACH Callback Rule**: Verify vendor bank-detail change procedures mandate voice/video callback to a previously verified phone number on file (never email reply alone).
- **Renewal Notice-Deadline Anchor**: Confirm SaaS renewal alerts trigger at `notice_deadline - 30 days` (not `contract_end_date`) with a named business owner and central corporate billing (never personal cards).
- **Emergency Waiver Expiry**: Verify sole-source/urgent waivers carry a hard `<= 30-day` expiration and mandatory post-hoc Security/Finance audit.

## Verification Commands
```bash
# Scan procurement/expense policies and renewal trackers for missing notice deadlines or personal-card risks
rg -ni "TBD|TODO|Misc Software|personal card|contract_end_date|placeholder" *procurement* *expense* *renewal* *po* *.md *.csv *.yaml *.yml 2>/dev/null || true

# Check SaaS renewal CSVs for missing notice_deadline or owner_role
python3 -c "import glob, csv; [print(f, i) for f in glob.glob('*renewal*.csv') + glob.glob('*procurement*.csv') for i, r in enumerate(csv.DictReader(open(f)), 2) if not r.get('notice_deadline') or not r.get('owner_role')]"
```
## Learned Edge Cases
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- Anchor all SaaS renewal alerts to `notice_deadline - 30 days` (never `contract_end_date`) so cancellation decisions happen before auto-renewal locks in.
- Enforcing executive spend sign-offs solely per individual invoice lets buyers break large purchases into multiple smaller bills just below approval thresholds, bypassing budget governance. Aggregate cumulative vendor spend per period before evaluating approval tiers.
- Allowing employees to submit travel receipts months after trip completion breaks monthly close accuracy and delays vendor reconciliation; enforce a thirty-day submission cutoff tied to automated weekly reminders.
- Letting a single employee initiate and approve large vendor wire transfers invites invoice-spoofing fraud and costly typos; enforce dual-control separation requiring independent secondary sign-off above defined dollar thresholds.
- Entering vendor bills manually across email and Slack requests lets slightly re-sent PDFs pass approval twice. Enforce unique vendor-plus-invoice-number checks prior to releasing payment batches.
- Routing vendor spend for finance review only after signatures or card charges complete prevents budget trade-offs or vendor consolidation. Enforce pre-purchase PO thresholds before commitment.
