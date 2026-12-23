---
id: business-and-finance/finance-and-economics/accounting-tax-and-fintech-compliance
pillar: business-and-finance
subdomain: finance-and-economics
tags: [accounting, tax, fintech, reconciliation, compliance]
file_types: ["*ledger*", "*invoice*", "*tax*", "*reconcil*", "*payout*", "*kyc*"]
---
# Domain Playbook: Accounting, Tax & Fintech Compliance

*Covers: Double-entry ledger invariants, payment reconciliation, revenue recognition (ASC 606), indirect tax/VAT/GST nexus, payout/escrow controls, and KYC/AML/PCI scope.*

## Map

- **Ledger & Money Representation**: Immutable double-entry journal (`debit == credit`), integer minor units (cents) or fixed-decimal arithmetic, and currency/FX rate snapshots.
- **Reconciliation & Settlement**: Gateway reports (Stripe/Adyen/bank statements) vs internal ledger vs customer invoices; pending, settled, disputed, and refunded states.
- **Revenue Recognition & Tax**: Deferred vs recognized revenue (ASC 606 / IFRS 15), multi-year prepayments, sales tax/VAT/GST nexus thresholds, and tax-exempt certificates.
- **Regulatory & Custody Scope**: PCI-DSS cardholder scope, KYC/KYB/AML screening, OFAC sanctions checks, and money-transmitter / FBO escrow boundaries.

## Simulate

- **Zero-Sum Ledger & Rounding Test**: Run 10,000 split transactions (e.g., `$10.00` split 3 ways with `2.9% + $0.30` fee and `8.25%` tax); verify `SUM(debits) == SUM(credits)` to the exact minor unit with zero floating-point drift.
- **Chargeback, Partial Refund & FX Reversal**: Simulate a partial refund 45 days after settlement in a different FX rate; verify reversal entries never mutate historical closed periods and instead append compensating entries.
- **Three-Way Reconciliation Gap**: Inject a missing webhook, a duplicate settlement payout, and a bank fee deduction; verify automated reconciliation flags the exact penny discrepancy within `T+1` business day.
- **Tax Nexus & Deferred Revenue Roll-Forward**: Test an annual `$1,200` subscription billed Jan 15; verify `$100/mo` recognition schedule, unearned revenue liability balance, and jurisdiction tax calculation on net discounted price.

## Typical Failures

| Anti-Pattern | Trigger / Symptom | Failure Mode |
| :--- | :--- | :--- |
| **IEEE-754 Floats for Money** | Using `float`/`double` for balances or tax math | Silent penny drift (`0.1 + 0.2 != 0.3`) and failed ledger close |
| **Mutable Balance Columns** | `UPDATE accounts SET balance = balance - 50` without journal | Impossible to audit discrepancies; race conditions double-spend |
| **Booking Gross Annual Cash as Revenue** | Recognizing 12-month prepayment in Month 1 | Overstates revenue, violates ASC 606, fails financial audit |
| **Ignoring Sales Tax / VAT Nexus** | Crossing state/country transaction thresholds uncollected | Unbudgeted back-tax, penalties, and interest liabilities |
| **Touching Raw PANs / Unverified Payouts** | Handling raw card numbers or skipping KYC before payouts | Full PCI-DSS SAQ-D scope or AML/sanctions regulatory fine |

## Edge Cases

- **Closed-Period Backdating**: Posting a late credit memo into an already closed accounting month breaks prior board/tax filings; require open-period posting with prior-period adjustment flags.
- **Multi-Currency FX Revaluation**: Holding USD/EUR balances across month-end requires unrealized FX gain/loss entries at period close rate.
- **Marketplace Split Liability**: Treating gross GMV (including seller payouts) as platform revenue instead of net take-rate inflates top-line revenue illegally.
- **Idempotent Payout Retries**: Retrying a failed ACH/SEPA payout without an idempotency key sends duplicate funds that cannot be clawed back.

## Personas

- **External Financial Auditor**: Samples random invoices and traces them from bank statement -> gateway settlement -> journal entry -> deferred revenue schedule.
- **Tax Nexus Regulator**: Checks customer billing addresses against state/EU VAT registration and collection records.
- **Double-Spend / Refund Abuser**: Triggers concurrent refund/withdrawal requests to exploit non-atomic balance updates.
- **Fractional-Penny Accumulator**: Exploits naive rounding (`Math.round` per line item) across thousands of micro-transactions.

## Line-Level & Implementation Checks

- **Minor-unit integer / `Decimal` math**: Verify money fields use integer minor units (`amount_cents`) or fixed-precision `Decimal` (never `float`/`number` in JSON or SQL `REAL`), with explicit rounding mode (`HALF_EVEN`/`HALF_UP`).
- **Append-only double-entry journal**: Confirm ledger tables reject `UPDATE`/`DELETE` on posted entries and enforce `SUM(debits) == SUM(credits)` per transaction ID.
- **Period-lock & reconciliation gates**: Check accounting close dates block backdated writes and daily settlement jobs assert zero unexplained variance against gateway/bank exports.
- **PCI & KYC/AML boundaries**: Verify cardholder data is tokenized via PSP (never stored in app DB/logs) and payout endpoints gate on verified KYC/KYB status.

## Verification Commands

- `rg -n "float\(|parseFloat\(|DOUBLE|REAL" src/ db/ 2>/dev/null || true` — flags floating-point types in financial/ledger paths.
- `python3 -c "import glob; print(glob.glob('*reconcil*.csv') or glob.glob('*ledger*.csv'))"` — locates reconciliation/ledger exports without assuming fixed filenames.

## Learned Edge Cases

*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Annual Prepaid SaaS Revenue Recognized Upfront Instead of Ratably**: Booking the full cash value of an annual prepaid subscription as immediate monthly revenue distorts ARR/MRR and violates ASC 606 / IFRS 15 accrual accounting. Record upfront cash as deferred revenue and recognize it ratably over the 12-month service period.
- **Upfront Recognition of Annual Prepaid Revenue**: Recognizing annual prepaid subscription cash upfront as current-month revenue instead of amortizing it over the service period distorts MRR and GAAP reporting. Record annual prepayments as deferred revenue and recognize ratably each month.
- **Commingled Personal and Business Bank Accounts**: Paying business expenses from personal accounts or depositing company revenue into personal checking risks piercing the corporate veil and complicates tax audits. Maintain strictly separated business bank accounts and corporate cards from day one.
- **Out-of-Order KYC Webhooks Overwrite Approved Status With Pending**: Applying third-party KYC/AML status webhooks blindly without checking event timestamps or monotonic state transitions allows a delayed `pending` webhook to downgrade an `approved` account. Enforce monotonic state transitions keyed by `updated_at` or `event_sequence`.
- **Double-Entry Ledger Allows Unbalanced Entries Without Atomic Check**: Inserting debit and credit ledger rows in separate non-atomic statements without enforcing a zero-sum constraint per `journal_entry_id` allows partial failures to unbalance the books. Wrap every journal entry in a database transaction and verify `SUM(amount) = 0`.
- **SaaS Accounting Recognizing Annual Prepayments as Day-One Revenue**: Recording upfront annual subscription cash receipts immediately as earned revenue instead of deferred revenue distorts monthly profitability and breaks accrual-basis financial reporting compliance. Schedule ratable revenue recognition over the service delivery period and track deferred revenue liabilities separately.
- **B2B Cross-Border Reverse Charge Applied Without Validating Tax ID**: Applying zero-rated VAT or GST reverse-charge treatment solely from a user-supplied checkbox or unvalidated text field creates audit liability when the buyer's tax ID is invalid or inactive. Validate VAT/GST registration numbers against official registries before exempting tax.
- **Payment Webhook Out-Of-Order Event Accounting Ledger Race Condition**: Processing payment gateway webhooks out of order (e.g., refund events arriving prior to payment capture events) creates negative account balance discrepancies when handlers assume strictly sequential delivery. Enforce event sequence timestamps and use idempotent event-sourcing ledger posting locks.
- Converting international invoices at static monthly exchange rates ignores bank settlement spreads and realized versus unrealized foreign-exchange gains or losses. Reconcile payout batches against actual settlement-bank FX rates and record realized variance in a dedicated ledger account.
- When upfront annual contracts are booked straight into current-month revenue instead of deferred revenue, dashboards spike erratically and mislead spending plans; recognize subscription revenue ratably over the service term.
- Deleting voided draft invoices from sequential numbering series triggers external auditor inquiries during year-end financial reviews; keep sequential invoice numbers immutable and issue linked credit notes for cancellations.
- Generating overlapping invoice numbers across billing systems or calendar resets triggers tax audit flags and duplicate payment rejections at enterprise AP desks. Enforce globally unique monotonic invoice sequences.
- Booking an entire twelve-month prepaid contract as earned revenue upon cash receipt creates artificial growth spikes in booking months followed by empty troughs later. Separate cash collections from accrual revenue recognition by amortizing prepaid contracts ratably across the service period.
- Reconcile bank feeds, payment processor payouts, and deferred-revenue schedules within five to ten business days after month-end before presenting financial statements. Unreconciled cash reports conceal duplicate charges and delayed refunds.
- Separate deferred revenue from earned monthly revenue under accrual accounting so annual prepayments never mask underlying operating cash burn. Spending upfront annual cash as though it were sustainable monthly margin creates liquidity traps at renewal time.
- Failing to validate buyer tax IDs at checkout applies incorrect VAT on cross-border business invoices and drives manual credit-note refunds. Validate VAT numbers inline and apply reverse-charge rules automatically.
- Calculate sales tax and VAT nexus using automated tax engines keyed to verified customer location and product taxability codes rather than manual flat rates. Hardcoded tax rates create retroactive compliance liabilities across states and countries.
- Pricing international contracts in foreign currencies without accounting for bank wire conversion spreads and volatility erodes thin operating margins quietly before payouts clear. Invoice in stable base currencies when feasible or hedge material multi-month receivables and track realized FX variance separately.
- Recording foreign-currency invoices strictly at settlement-day cash amounts hides unrealized exchange gains and losses across month-end close; track invoice-date spot rates separately and book FX adjustments on reconciliation.
- Summing multi-currency invoice entries directly or converting historical transactions at today's FX rate distorts past revenue reports and breaks period-close reconciliation. Store immutable transaction-date exchange rates alongside both native and reporting currency amounts.
- Quoting fixed annual fees in foreign currencies without accounting for conversion spreads and exchange-rate swings shrinks realized margins over long contracts. Re-price annually or hedge material FX exposures.
- Assuming tax collection applies only in the headquarters jurisdiction overlooks economic nexus thresholds triggered by remote revenue or order counts. Monitor rolling 12-month sales by jurisdiction automatically.
- When sales tax or VAT deposits pool inside the primary operating account, cash-on-hand dashboards overstate spendable runway; sweep collected indirect taxes into a segregated tax reserve account monthly.
- When selling digital or physical goods across multiple regions without automated threshold tracking, crossing revenue or transaction counts creates back-tax exposure; monitor trailing 12-month sales per jurisdiction with alerts at 75 percent of the statutory threshold.

- Record upfront annual subscription prepayments as deferred revenue (contract liability) and recognize them ratably as performance obligations are satisfied; do not recognize non-refundable setup fees on day one unless they represent a distinct standalone obligation.
- Monitoring individual cash transactions instead of aggregated daily customer totals misses reportable sums split across multiple transfers. Aggregate cash activity per customer across all channels within each business day.
- Checking foreign bank balances individually against the 10,000 dollar threshold misses the mandatory aggregate rule across all accounts. Sum the peak intraday balances of every foreign account across the calendar year.
