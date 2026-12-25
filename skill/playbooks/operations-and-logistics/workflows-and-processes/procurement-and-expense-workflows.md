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
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Anchor all SaaS renewal alerts to `notice_deadline - 30 days` (never `contract_end_date`) so cancellation decisions happen before auto-renewal locks in.
- Any vendor bank/ACH detail change must require voice/video callback to a previously verified phone number on file, never email reply alone.
- **Unvetted Shadow SaaS Purchased on Corporate Cards**: Allowing departments to expense recurring SaaS subscriptions on corporate cards without procurement or security intake creates duplicate tools and unvetted data exposure. Require a lightweight pre-approval check for any recurring software spend.
- **Self-Serve SaaS Expensed Without Security Intake**: When employees expense cloud tools on corporate cards without a lightweight security and data-classification check, unvetted vendors ingest customer PII; flag SaaS card charges above threshold for rapid security intake.
- Capture digital receipt photos immediately at purchase time rather than stuffing paper slips into wallets until month-end reconciliation. Faded thermal receipts and forgotten vendor context stall expense approvals.
- Requiring executive sign-off on every minor software subscription or travel receipt slows daily execution and frustrates managers. Establish tiered pre-approved spending caps with automated receipt capture, reserving manual committee approval strictly for purchases exceeding defined budget thresholds.
- Collecting faded meal or SaaS invoices lacking brief category tags, attendee names, or business purpose notes forces finance teams into stressful year-end guesswork during tax audits. Require concise purpose metadata directly inside receipt upload flows at submission time.
- Allowing employees to submit travel receipts months after trip completion breaks monthly close accuracy and delays vendor reconciliation; enforce a thirty-day submission cutoff tied to automated weekly reminders.
- Tier procurement and expense approval limits by risk and dollar amount, allowing fast auto-approval on low-value pre-budgeted items. Routing trivial recurring purchases through executive queues wastes leadership attention and delays routine work.
- Entering vendor bills manually across email and Slack requests lets slightly re-sent PDFs pass approval twice. Enforce unique vendor-plus-invoice-number checks prior to releasing payment batches.
- Reimbursing employee expense claims solely via manual PDF attachments without duplicate invoice-number or hash checks risks paying the same receipt twice across consecutive billing cycles. Enable automated duplicate detection and require itemized receipts for approvals.
- Routing vendor spend for finance review only after signatures or card charges complete prevents budget trade-offs or vendor consolidation. Enforce pre-purchase PO thresholds before commitment.
- Attaching uncapped shared corporate cards to metered cloud or API trials risks runaway surprise invoices before monthly reconciliation catches spikes. Issue vendor-specific virtual cards with strict monthly caps.
- Letting a single employee initiate and approve large vendor wire transfers invites invoice-spoofing fraud and costly typos; enforce dual-control separation requiring independent secondary sign-off above defined dollar thresholds.
- Aggregate cumulative vendor spend over rolling 12-month periods when enforcing procurement approval tiers rather than checking single invoice amounts alone. Split invoices bypass security and budget controls silently.
- Enforcing executive spend sign-offs solely per individual invoice lets buyers break large purchases into multiple smaller bills just below approval thresholds, bypassing budget governance. Aggregate cumulative vendor spend per period before evaluating approval tiers.

- Match supplier invoices against both the approved purchase order (price and terms) and the goods receipt (quantity delivered) before payment approval, routing variances outside tolerance limits to exception review.
- Automatic SaaS contract renewals trigger charges during year-end budget freezes when renewal notice windows close before next-year allocations are finalized, causing unapproved spend or abrupt service shutoff. Require procurement intake to align cancellation notice dates with quarterly budget planning cutoffs.
- Converting foreign-currency purchase requests using static monthly rates allows settlement amounts to exceed approval thresholds when exchange rates swing between PO issuance and invoice payment. Re-evaluate approval gates whenever settled home-currency totals breach configured tolerance bands.
- Reissuing a corrected invoice after a partial payment without voiding the original record lets accounts payable match and settle both documents in parallel. Require credit-memo reversal of the superseded invoice before approving any replacement payout.
- Approving multi-month service orders right before a fiscal boundary without splitting service delivery dates pushes the entire expense into a single period and distorts budget utilization. Tag every purchase order with explicit service start and end dates to trigger automatic accrual allocation.
- Uploading a home-state tax exemption certificate for vendor purchases delivered to another state triggers unexpected tax charges, invoice holds, and payment delays at accounts payable. Store jurisdiction-specific exemption certificates in the vendor portal and verify delivery-location eligibility before issuing purchase orders.
- When routine low-risk vendor reviews stall for weeks in serial approval queues, staff bypass intake entirely by paying on personal cards and submitting reimbursements later. Publish a fast-track checklist for low-risk spend so teams stay inside visible procurement channels.
- Vendor agreements omitting an explicit non-renewal opt-in silently roll over into a full annual term with list-price uplift. Strike automatic renewal clauses or cap renewal increases with a written 60-day opt-in requirement before budget lock.
- When month-end expense cutoffs evaluate employee local timezones instead of one canonical UTC close timestamp, late receipts slip into the wrong fiscal period and distort accruals. Enforce a single UTC cutoff deadline with automated period-lock routing to the next open ledger cycle.
- When a finance team voids an approved purchase order inside the internal ledger without issuing a written cancellation confirmation to the supplier, goods still ship and trigger disputed invoices. Require a timestamped vendor acknowledgment before closing any canceled purchase order.
- When offboarding checklists deactivate central email accounts without triggering per-vendor seat revocation, paid per-seat licenses continue renewing silently for months on corporate cards. Tie license deprovisioning directly to identity provider group removal and reconcile active seats quarterly.
- Tracking software contract expiration dates without alerting owners ahead of the mandatory sixty- or ninety-day cancellation notice cutoff silently triggers binding full-year auto-renewals. Schedule procurement alerts at least thirty days before the contractual opt-out deadline.
