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
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- **Out-of-Order KYC Webhooks Overwrite Approved Status With Pending**: Applying third-party KYC/AML status webhooks blindly without checking event timestamps or monotonic state transitions allows a delayed `pending` webhook to downgrade an `approved` account. Enforce monotonic state transitions keyed by `updated_at` or `event_sequence`.
- **Double-Entry Ledger Allows Unbalanced Entries Without Atomic Check**: Inserting debit and credit ledger rows in separate non-atomic statements without enforcing a zero-sum constraint per `journal_entry_id` allows partial failures to unbalance the books. Wrap every journal entry in a database transaction and verify `SUM(amount) = 0`.
- When selling digital or physical goods across multiple regions without automated threshold tracking, crossing revenue or transaction counts creates back-tax exposure; monitor trailing 12-month sales per jurisdiction with alerts at 75 percent of the statutory threshold.
- Generating overlapping invoice numbers across billing systems or calendar resets triggers tax audit flags and duplicate payment rejections at enterprise AP desks. Enforce globally unique monotonic invoice sequences.
- Checking foreign bank balances individually against the 10,000 dollar threshold misses the mandatory aggregate rule across all accounts. Sum the peak intraday balances of every foreign account across the calendar year.
- Calculate sales tax and VAT nexus using automated tax engines keyed to verified customer location and product taxability codes rather than manual flat rates. Hardcoded tax rates create retroactive compliance liabilities across states and countries.
- **Annual Prepaid SaaS Revenue Recognized Upfront Instead of Ratably**: Booking the full cash value of an annual prepaid subscription as immediate monthly revenue distorts ARR/MRR and violates ASC 606 / IFRS 15 accrual accounting. Record upfront cash as deferred revenue and recognize it ratably over the 12-month service period.
- Recording foreign-currency invoices strictly at settlement-day cash amounts hides unrealized exchange gains and losses across month-end close; track invoice-date spot rates separately and book FX adjustments on reconciliation.
- Monitoring individual cash transactions instead of aggregated daily customer totals misses reportable sums split across multiple transfers. Aggregate cash activity per customer across all channels within each business day.
- Quoting fixed annual fees in foreign currencies without accounting for conversion spreads and exchange-rate swings shrinks realized margins over long contracts. Re-price annually or hedge material FX exposures.
