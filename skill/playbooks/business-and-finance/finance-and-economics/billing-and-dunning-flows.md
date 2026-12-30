---
id: business-and-finance/finance-and-economics/billing-and-dunning-flows
pillar: business-and-finance
subdomain: finance-and-economics
tags: [billing, dunning, payments, involuntary-churn, taxes]
file_types: ["*.json", "*.yaml", "*.yml", "*billing*", "*dunning*", "*invoice*"]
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

## Line-Level & Implementation Checks
- **State Transition Idempotency & Ordering**: Verify every webhook/billing state transition (`past_due -> active`, `trialing -> active`) checks event timestamp/sequence version so out-of-order events cannot revert a paid subscription to `past_due`.
- **Currency & Minor-Unit Rounding**: Check that all amounts use integer minor units (cents) or explicit half-up rounding per line item; verify tax/VAT is computed after discounts and proration credits, not before.
- **Proration & Micro-Refund Floor**: Verify mid-cycle seat downgrade formulas specify a minimum credit/refund threshold (e.g., `>= $1.00`) and exact day-count basis (`actual/actual` vs. `30-day`).
- **Dunning Retry & Grace-Period Arithmetic**: Confirm retry timestamps (`Day 0, 3, 7, 14`) strictly precede hard suspension (`Day 15+`) and that grace-period dates match across config, email copy, and in-app banners.
- **Recipient Fallback & Role Coverage**: Verify dunning notifications target `billing_contact` AND `account_admin` (plus in-app banner), never solely the original signup `user_id`.
- **Idempotency Keys & Double-Submit Guard**: Check every payment-attempt/invoice-finalization spec requires a deterministic idempotency key (`invoice_id + attempt_no`) to prevent duplicate charges.

## Verification Commands
```bash
# Check billing config/spec files for hardcoded secrets, missing idempotency keys, or ambiguous TBD/TODOs
rg -n "TODO|TBD|FIXME|placeholder" billing* dunning* invoice* *.md *.yaml *.yml *.json 2>/dev/null || true

# Validate JSON/YAML billing state-machine or dunning schedule syntax
python3 -c "import glob, json; [json.load(open(f)) for f in glob.glob('*billing*.json') + glob.glob('*dunning*.json')]"
python3 -c "import glob, yaml; [yaml.safe_load(open(f)) for f in glob.glob('*billing*.y*ml') + glob.glob('*dunning*.y*ml')]"
```

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Subscription Dunning Canceling on First Soft Card Decline**: When recurring billing cancels a subscription immediately on a first soft payment decline without smart retries and card-update notices, involuntary churn spikes; run a 14-day retry schedule with pre-dunning reminders.
- **Dunning Retries Without Card Updater Lock Out Involuntary Churn**: Retrying expired or reissued cards on a fixed schedule without integrating network account-updater webhooks or smart retry windows exhausts attempt limits and cancels active subscribers needlessly. Pair automated card updater refreshes with grace-period notifications and targeted decline-code handling.
- **Billing Systems Lacking Proration Logic on Mid-Cycle Plan Upgrades**: Changing customer subscription tiers mid-billing-cycle without deterministic proration rules either double-charges the remaining period or grants unbilled days on the higher tier. Compute exact time-based credits and debits on one invoice ledger and preview the net prorated amount before confirming upgrades.
- **Auto-Converting Free Trials Without Advance Notice**: Charging a customer's card at the end of a free trial without sending a clear advance reminder email drives avoidable chargebacks and support tickets. Send a pre-conversion notice 3 to 7 days ahead with a direct cancellation link.
- **Dunning Retry Timing Repeats Issuer Holds**: Retrying failed subscription charges on a fixed daily schedule can repeatedly collide with issuer batch holds; use processor-supported smart retries or vary retry timing across local business hours.
- **Immediate Hard Lockout on First Failed Renewal Payment**: Immediately suspending tenant access on the first failed card renewal (e.g., expired card or bank fraud hold) causes unnecessary involuntary churn. Provide a 7-14 day dunning grace period with in-app banners and read-only fallback before suspension.
- **Mid-Cycle Seat Downgrade Issues Immediate Cash Refund Instead of Credit**: Issuing automatic card refunds on mid-cycle seat reductions incurs non-refundable payment-processor fees and encourages seat-cycling abuse. Apply prorated downgrade balances as account credit toward the next invoice.
- **Trial Auto-Conversion Without Pre-Charge Reminder Triggers Chargebacks**: Converting a free trial to a paid subscription without sending an explicit pre-renewal reminder 3-7 days prior drives avoidable friendly-fraud chargebacks. Send a clear pre-charge notice with a one-click cancellation link.
- **Usage-Based Billing Aggregates Events by Ingestion Time Instead of Event Time**: Attributing metered usage events to the billing period using server ingestion time instead of event occurrence time causes delayed retry batches to bill customers in the wrong month. Bucket usage by event timestamp with a defined late-arrival grace window.
- Processing payment refunds or chargebacks in the billing dashboard without firing corresponding entitlement-revocation webhooks leaves refunded accounts retaining paid tier access indefinitely. Tie every refund and dispute state transition directly to automated license downgrade events.
- Paying net-30 vendor invoices strictly on day thirty ignores standard 2-10 net-30 terms that yield high annualized risk-free returns when surplus cash reserves exist. Review AP discount terms weekly against short-term treasury yields and automate early capture whenever liquidity allows.
- Upgrading users from monthly to annual billing immediately without displaying a clear prorated credit preview triggers support disputes and chargebacks; show exact remaining-cycle credit and net charge before confirming plan switches.
- Fighting payment disputes ad hoc without pre-archived invoice, delivery, and login proof misses short processor evidence windows. Assemble standardized dispute evidence automatically upon notice.
- Locking out paying customers on the first failed invoice charge causes avoidable churn from transient bank fraud blocks or expired cards. Run staged smart retries with an explicit grace window and in-app update banner before suspension.
- Dispatching identical automated failure notices across every retry blurs urgency and gets ignored by busy buyers. Escalate subject clarity progressively and include one-click authenticated card update links.
- Retrying a failed subscription charge repeatedly on an expired card triggers soft declines until forced cancellation even when the issuing bank has already issued a replacement number. Enable network account updater services before dunning starts and vary retry timing across billing cycles.
- When dunning retries fire on rigid 24-hour offsets, soft declines frequently re-fail during low-liquidity weekend windows; space retries across business days and align at least one attempt with typical payroll clearing dates.
- Retrying hard-decline codes such as stolen, closed, or invalid account repeatedly wastes gateway fees and never recovers funds. Branch retries strictly on soft declines and prompt card updates immediately for hard declines.
- Calculating mid-cycle subscription upgrades and downgrades sequentially from mutable invoice lines lets rapid plan toggling accumulate rounding drift or negative net balances. Compute proration atomically from the immutable anchor billing period and cap issued credits at net charges paid.
- Letting payment-processor dispute notifications sit in an unmonitored inbox past the card network's response window results in automatic default loss plus penalty fees even when delivery proof exists. Route chargeback webhooks to a monitored alert queue and submit structured evidence packets promptly before expiry.
- Differentiate soft declines from hard declines in subscription dunning workflows and halt automatic retries immediately on hard codes such as stolen card or closed account. Blindly retrying hard declines triggers network penalty fees and degrades merchant authorization rates.
- Send failed-payment dunning notifications from a monitored human-reply address rather than a no-reply mailbox. Customers with card blocks or corporate PO questions abandon subscriptions when they cannot reply directly for help.
- Retrying stolen, closed, or invalid-account hard declines on the same automatic schedule as temporary soft declines incurs gateway retry fees and risks card-network excessive-retry penalties. Separate hard declines immediately into customer payment-method update flows.
- Schedule smart failed-invoice retries aligned around local business hours and mid-month or first-of-month payroll windows rather than clustered midnight sweeps. Timed retries recover substantially more insufficient-funds soft declines.
- Retrying failed subscription charges on fixed intervals without enabling automatic network card-account updater causes avoidable involuntary churn on reissued cards; integrate card updater tokens and send pre-expiry notices before the renewal cycle.

- Map subscription `past_due` status to a time-bounded grace period while Smart Retries run, and transition exhausted retries to `unpaid` (leaving future invoices in draft) or `canceled` to revoke product access rather than serving unpaid accounts indefinitely.
- Granting irreversible high-value credits immediately on ACH initiation exposes billing flows to later insufficient-funds returns. Place payouts or irreversible entitlements on hold until the bank return window clears.
- When a customer updates their payment method inside the portal after retries begin, failing to immediately re-attempt the latest open invoice leaves the account suspended in `past_due` until the next scheduled sweep; trigger an immediate idempotent retry on payment-method replacement and clear the banner once settled.
- When annual subscriptions auto-renew across multi-currency regions using stale tax-ID validation cached from signup, expired or deregistered VAT/GST IDs trigger retroactive tax liabilities during audits; re-validate reverse-charge tax IDs prior to renewal invoice finalization and record validation timestamps.
- When credit-card dunning emails include an unauthenticated magic link to update billing details without expiration or scope limits, forwarded emails allow former employees or inbox listeners to modify payment methods or view invoices; bind payment-update links to short-lived single-use tokens scoped strictly to the billing form.
