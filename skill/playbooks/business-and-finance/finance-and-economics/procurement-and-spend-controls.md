---
id: business-and-finance/finance-and-economics/procurement-and-spend-controls
pillar: business-and-finance
subdomain: finance-and-economics
tags: ["procurement", "spend-controls", "purchase-orders", "accounts-payable", "expense-policy"]
file_types: ["*.md", "*.csv", "*.yaml", "*.yml", "*procurement*", "*purchase-order*", "*expense*", "*spend*"]
---
# Domain Playbook: Procurement & Spend Controls

*Covers: Purchase-order (PO) workflows, delegation-of-authority (DoA) approval tiers, 3-way AP matching, corporate card limits, vendor bank-change verification, split-PO bypass detection, shadow SaaS spend, and expense reimbursement audits.*

## Map
- Inventory every spending channel: PO/invoice AP, virtual and physical corporate cards, ACH/wire rails, employee reimbursements, and auto-renewing SaaS cards.
- Map Delegation of Authority (DoA) approval thresholds by dollar tier, contract duration, and budget owner (department head, VP, CFO, CEO/board).
- Document vendor onboarding prerequisites: W-9/W-8BEN, insurance certificates, security/privacy review, sanctions check, and out-of-band bank-account verification.
- Capture renewal-notice calendars, auto-renewal opt-out windows, and card-holder offboarding revocation SLAs.

## Simulate
1. **Split-PO Threshold Bypass**:
   - Simulate a manager splitting a `$24,000` consulting commitment into three `$8,000` invoices to stay under a `$10,000` VP approval gate. Without rolling cumulative-spend aggregation per vendor, budget controls are trivially bypassed.
2. **Vendor Bank-Change BEC Attack**:
   - Trace an emailed PDF invoice from an existing supplier claiming "updated wire routing details." If AP updates bank info from email alone without out-of-band callback to a pre-verified number on file, funds are irrecoverably wired to an attacker.
3. **Ghost SaaS Renewal on Departed Employee Card**:
   - Model an annual `$18,000` software subscription linked to a former employee's corporate card or email alias. Without centralized card issuance and HR-linked offboarding sweeps, auto-renewal charges clear silently 12 months after nobody uses the tool.
4. **Duplicate Invoice Payment Across Channels**:
   - Submit the same supplier invoice once as a PDF attachment to AP and once via an employee expense report. Without invoice-number + vendor + amount deduplication, both payouts clear before month-end reconciliation flags the error.

## Line-Level & Implementation Checks
- **Three-Way Match Gate**: Verify goods/services invoices above policy threshold reconcile PO, receiving/acceptance sign-off, and invoice price/quantity before payment release.
- **Segregation of Duties (SoD)**: Confirm the person who creates a vendor master record cannot also approve POs or release bank payments for that vendor.
- **Rolling Aggregate Thresholds**: Check approval rules evaluate cumulative 30-day/annual spend per vendor and requester rather than isolated single-invoice amounts.
- **Out-of-Band Bank Verification**: Verify every new vendor bank record or change request requires verbal/phone callback to an independently sourced corporate contact—never solely replying to the change-request email.

## Verification Commands
```bash
# Scan procurement policies or spend specs for missing thresholds, TBD owners, or unchecked bank-change flows
rg -ni "(TBD|TODO|no po|verbal approval|auto.?renew|reimburse without receipt|same person approves)" *procurement* *purchase-order* *expense* *spend* *.md *.yaml *.yml 2>/dev/null || true
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| **No-PO, No-Pay Missing** | Invoices arrive after work started with zero prior PO | Unbudgeted liabilities surface at month-end close; finance loses leverage |
| **Split-PO Approval Evasion** | Multiple back-to-back invoices just below approval limit | Cumulative unapproved commitments blow departmental budgets |
| **Email-Only Bank Changes** | AP accepts updated ACH/wire info directly from email thread | Business Email Compromise (BEC) drains large outgoing wires |
| **Single-Person AP Control** | Same clerk adds vendors, approves bills, and triggers wires | Internal fraud or unreviewed payment errors go undetected |
| **Shared Physical Corporate Cards** | One company card shared across team members or Slack channels | Zero accountability, busted receipts, and painful fraud recovery |
| **Missed Auto-Renewal Deadlines** | No owner or 60-day alert on SaaS/vendor annual contracts | Unwanted tools lock in full-year cash spend automatically |

## Edge Cases
- **Currency & FX Rounding Drift on Multi-Entity POs**: Issuing a PO in USD while receiving an invoice in EUR/GBP breaks rigid automated exact-match tolerances unless policy specifies a defined FX tolerance band and approval step.
- **Prepaid Gift Cards & Cash-Equivalent Expenses**: Reimbursing gift cards, crypto, or cash-equivalent perks as standard meals obscures taxable compensation rules and creates easy embezzlement paths.
- **Emergency Weekend Incident Spend**: Rigid 5-day PO queues during a production outage tempt engineers to swipe personal cards or spin up unapproved enterprise trials; maintain a documented emergency fast-track threshold with 48-hour post-incident ratification.
- **Credit Memo & Return Reconciliation**: Partial returns or overbilling credits left in email threads instead of entered against the vendor AP ledger cause full-amount repeat payments on future billing cycles.

## Personas
- **AP / Finance Controller**: Enforces 3-way matching, segregation of duties, bank-change callbacks, and clean month-end accruals.
- **Budget Owner / Department Lead**: Needs clear approval thresholds, real-time remaining PO balance, and advance renewal notices.
- **Internal Auditor / Fraud Reviewer**: Hunts for split POs, round-dollar invoices, duplicate receipts, and vendor-employee address matches.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- When approval workflows evaluate only individual invoice totals instead of rolling cumulative vendor spend, requesters split large commitments into multiple smaller invoices just below the VP threshold; aggregate spend per vendor and requester over a 30-to-90-day window before routing approvals.
- When AP updates supplier ACH or wire routing numbers based solely on an emailed PDF notice, Business Email Compromise attackers redirect outgoing payments before the next reconciliation cycle; mandate out-of-band callback verification using a pre-existing trusted phone number for every bank-detail change.
- When recurring vendor and SaaS contracts tie payment to a shared or personal employee corporate card, employee departures or card expirations trigger either ghost auto-renewals or surprise production lockouts; issue vendor-scoped virtual cards owned by a role-based team inbox and track 60-day cancellation notice dates in one central ledger.
- When the same finance staff member can both create a vendor record and release payments without independent review, fictitious-vendor fraud or duplicated disbursements slip past bank reconciliations; enforce strict segregation of duties separating vendor onboarding, PO approval, and payment execution.
- When PO approval checks verify invoice totals against the quote but ignore auto-renewal uplift clauses or unapplied partial-return credit memos, duplicate payments and silent 10–20% annual price escalations drain operating budget unnoticed; attach contract cap/renewal dates and open credit-memo balances directly to the AP three-way match screen.
