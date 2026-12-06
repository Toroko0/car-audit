---
id: business-and-finance/finance-and-economics/billing-and-dunning-flows
pillar: business-and-finance
subdomain: finance-and-economics
tags: [billing, dunning, payments, involuntary-churn, taxes]
---
# Domain Playbook: Billing & Dunning Flows

*Covers: Subscription billing specs, invoice/ACH workflows, failed-payment dunning sequences, proration, and tax handling.*

## Map
1. **Payment Methods & Rails**: Map cards, ACH/SEPA direct debit, wire/PO invoicing, and regional wallets against ticket size (`> $5k` ACV needs ACH/wire, not card caps).
2. **Lifecycle State Machine**: Trace `Trial -> Active -> Past_Due (Grace) -> Suspended -> Canceled -> Reactivated`, including exact feature access at each state.
3. **Dunning Retry & Comms Cadence**: Map smart retry schedule (`Day 0, 3, 7, 14`), card-updater hooks, in-app banners, and emails sent to *billing owner* (not just end-user).
4. **Proration, Upgrades & Refunds**: Define mid-cycle seat additions/removals, downgrade timing (end-of-period vs. immediate credit), and tax/VAT calculation boundaries.

## Simulate
1. **Involuntary Churn Recovery Math**: If `4%` of monthly card charges fail (`expired card / NSF / fraud flag`), compare recovery with smart retries + grace banners (`55-70%` recovered) vs. immediate cancel (`0%` recovered):
   - Verify grace period (`10-21 days`) before hard lockout so paying teams aren't locked out of production tools on Friday night due to a bank fraud false-positive.
2. **Mid-Cycle Upgrade/Downgrade Abuse Test**: Simulate adding 20 seats on Day 10, exporting data, then dropping 19 seats on Day 11; verify proration/credit rules prevent gaming or endless micro-refunds (`< $1` fees).
3. **Invoice-to-Card Mismatch Test**: Simulate a `$30k` annual enterprise invoice routed through a `$5k`-limit corporate Amex without ACH/wire option; verify fallback invoice rail exists.
4. **Dunning Recipient Trace**: Test who gets the "Payment Failed" email when the buyer's former intern put their email on the card 2 years ago; verify in-app Admin banner + secondary billing contact exist.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Instant Lockout on First Decline | Account frozen at 00:01 after 1 soft bank decline | Enraged customers suffer outages; mass involuntary churn |
| Email-Only Dunning to Dead Inbox | Only original signup user receives failure notices | Billing contact never sees warning; team suddenly cut off |
| Broken Mid-Cycle Proration | Upgrades/downgrades issue messy negative invoices | Reconciliation errors, double charges, angry finance tickets |
| Unhandled Tax / VAT / GST | Ignoring regional tax thresholds or VAT ID validation | Back-tax liabilities + manual refund re-issuance nightmare |
| Missing Double-Submit Idempotency | User clicks "Pay" twice on slow mobile network | Duplicate charges trigger instant bank chargebacks and penalties |
| No Pause / Grace Option | Only binary Active vs. Delete Workspace | Short-term card issues permanently destroy customer data/state |

## Edge Cases
- **SCA / 3D Secure Off-Session Failures**: EU PSD2/SCA rules block silent recurring retries on certain cards unless customer authenticates in-app via hosted payment-update link.
- **Enterprise PO / Net-60 Late Reality**: Treating Net-30 enterprise invoices like instant card dunning (auto-suspending a `$120k` customer on Day 31 while AP waits on signature) destroys executive relationships.
- **Webhook Out-of-Order Delivery**: `invoice.payment_succeeded` arriving before `customer.subscription.updated` leaves paid users stuck in `past_due` state unless state transitions use idempotent timestamps/versions.
- **Currency Conversion & FX Fee Surprises**: Charging foreign cards in USD without upfront fee disclosure causes unexpected customer bank fees and dispute filings.

## Personas
- **Expired-Card Admin**: Never checks the shared `ops@` alias; only notices when an in-app banner appears.
- **Enterprise AP Clerk**: Cannot pay via credit card and requires PDF W-9 + Net-30 ACH invoice with PO number.
- **Frustrated EU Buyer**: Repeatedly fails silent card retries because 3DS challenge requires interactive login.
- **Seat-Cycling Abuser**: Spikes seats briefly for batch jobs and immediately downgrades expecting full cash refunds.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
