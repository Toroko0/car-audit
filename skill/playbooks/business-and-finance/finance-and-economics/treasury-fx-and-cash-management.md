---
id: business-and-finance/finance-and-economics/treasury-fx-and-cash-management
pillar: business-and-finance
subdomain: finance-and-economics
tags: ["treasury", "cash-management", "fx-hedging", "counterparty-risk", "wire-controls"]
file_types: ["*.md", "*.csv", "*.xlsx", "*treasury*", "*cash-policy*", "*fx*", "*liquidity*"]
---
# Domain Playbook: Treasury, FX & Cash Management

*Covers: Corporate liquidity and operating-cash policies, bank/counterparty concentration limits, insured sweep vs. uninsured deposits, multi-currency FX exposure and hedging discipline, payment rail settlement lags, debt covenant headroom, and dual-control wire approval workflows.*

## Map
- Inventory every bank account, money-market sweep, brokerage custody account, payment-processor reserve balance, and credit facility with legal entity ownership and currency.
- Quantify uninsured deposit exposure per institution, including affiliated subsidiaries that share a single deposit-insurance license, and map intra-group cash sweeping rules.
- Break out revenue, payroll, cloud/vendor spend, and intercompany payables by currency to distinguish true natural hedges from directional FX exposure.
- Document authorized signatories, dual-control approval thresholds, callback verification rules for bank-detail changes, and standing covenant ratios (minimum cash, liquidity coverage).

## Simulate
1. **Single-Bank Freeze / Settlement Outage**:
   - Assume the primary operating bank halts outbound wires for 72 hours during payroll week. Verify whether a secondary operating institution holds enough cleared, unencumbered cash and pre-tested payroll rails to execute payroll without breach.
2. **Unhedged FX Swing Under Fixed Local Costs**:
   - Stress-test a 15–20% adverse move between billing currency and primary payroll/vendor currency over two quarters. Check whether gross margin or runway drops below board thresholds before pricing adjustments take effect.
3. **Processor Rolling Reserve / Payout Hold**:
   - Simulate a payment processor imposing a 10–25% rolling reserve or 14-day payout hold after a dispute spike. Confirm operating cash covers fixed obligations without counting unsettled processor balances as available liquidity.
4. **Business-Email-Compromise (BEC) Wire Diversion**:
   - Walk through an attacker sending a spoofed CFO email requesting an urgent vendor bank-account update. Confirm out-of-band callback verification using a pre-registered directory number and dual approval block the transfer.

## Line-Level & Implementation Checks
- **Counterparty & Sweep Diversification**: Verify operating policies cap uninsured balances per bank, distinguish direct sovereign-backed T-bills from prime/credit funds, and confirm daily sweep cutoffs leave cleared payroll liquidity.
- **FX Policy Boundaries**: Check that hedging instruments match known contracted cash flows (not speculative forecasts), with documented hedge ratios, mark-to-market reporting, and margin-call liquidity buffers.
- **Dual-Control Payment Hygiene**: Verify every wire, ACH template change, and vendor bank-detail edit requires two distinct approvers plus out-of-band phone verification against a stored master record.
- **Covenant & Available-Cash Reporting**: Confirm liquidity dashboards separate restricted cash (escrow, lease letters of credit, tax trust funds, card reserves) from freely spendable operating cash.

## Verification Commands
```bash
# Flag restricted-cash confusion, missing callback controls, or placeholder FX policies
rg -ni "(TBD|TODO|uninsured|single bank|no hedge|email approval|wire change|rolling reserve|restricted cash)" *treasury* *cash-policy* *fx* *liquidity* *.md *.csv 2>/dev/null || true
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| **Single-institution concentration** | Payroll, AP, and excess reserves all sit in one uninsured operating account | Bank freeze, compliance hold, or outage halts payroll and vendor payments overnight |
| **Restricted cash counted as runway** | Dashboard sums escrow, customer deposits, or lease LCs into operating cash | Liquidity crisis arrives months earlier than board reports indicate |
| **Email-only vendor bank updates** | AP staff update wire instructions based solely on emailed PDF invoices | BEC spoofing redirects large recurring settlements to attacker accounts |
| **Speculative or margin-unfunded FX hedges** | Forward contracts sized to optimistic sales forecasts or lacking margin cash | Reversed forecasts force costly unwinds or margin calls during cash crunches |
| **Unhedged payroll-vs-revenue currency split** | Revenue billed in USD while engineering payroll is fixed in EUR/GBP/CAD | Double-digit FX swing silently compresses runway and hiring capacity |
| **Untested backup banking rails** | Secondary bank account exists on paper with zero active payroll/AP templates | During a primary outage, KYC re-verification and ACH setup delay payments for weeks |

## Edge Cases
- **Deposit-Insurance Aggregation Trap**: Splitting cash across two brand-name accounts owned by the same chartered parent bank does not double insurance protection; verify distinct charter IDs and sweep-program custodian breakdowns.
- **Same-Day Settlement vs. Ledger Cutoffs**: Money-market redemptions initiated after Friday afternoon cutoffs settle on the next business day (or Tuesday after bank holidays), causing Monday payroll ACH pulls to bounce despite high total balances.
- **Cross-Border Withholding on Intercompany Sweeps**: Automatically sweeping surplus cash from a foreign subsidiary to the parent entity can be reclassified as a taxable dividend or trigger withholding taxes if no formal loan or cash-pooling agreement exists.
- **Credit-Facility MAC Clause Pullback**: Counting an undrawn revolving line of credit as guaranteed emergency cash ignores Material Adverse Change (MAC) clauses that let lenders freeze draws precisely when revenue drops.

## Personas
- **Corporate Treasurer / CFO**: Balances yield optimization against zero-loss principal preservation, instant liquidity access, and clean board covenant headroom.
- **Controller / AP Lead**: Enforces segregation of duties, callback verification, restricted-cash classification, and reconciliation of in-transit processor payouts.
- **External Auditor / Board Audit Committee**: Challenges counterparty concentration, derivative accounting classification, intercompany transfer terms, and fraud controls.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- When teams park operating reserves in a money-market sweep without checking T+1 redemption and bank-holiday cutoffs, automated payroll or tax debits initiated on a morning cycle bounce with overdraft penalties; maintain a standing cleared checking buffer equal to at least one full payroll and AP cycle.
- When finance dashboards merge customer trust funds, security deposits, or processor rolling reserves into headline cash, leadership overestimates spendable runway and misses loan covenant minimums; present restricted and encumbered balances as a separate non-operating line item in every weekly cash report.
- When accounts payable updates a supplier's routing or IBAN solely from an emailed PDF change notice, business-email-compromise attacks divert entire invoice runs irreversibly; require dual approval and an out-of-band callback to a pre-existing verified contact number before activating any bank-detail edit.
- When multinational startups hedge FX exposure using forward contracts sized to aggressive annual sales projections rather than committed cash flows, a bookings miss forces expensive contract unwinds; cap hedges to contracted or high-confidence near-term obligations and reserve cash for mark-to-market collateral calls.
- When companies spread operating deposits across multiple branded fintech apps or sweep accounts that silently route funds into the same underlying chartered bank, balances still aggregate under a single deposit-insurance cap; inspect and diversify across distinct bank charter IDs rather than consumer brand names.
