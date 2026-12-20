# Candidate: Multi-Currency Ledger Sums Amounts Without Spot-Rate Snapshots
Target: playbooks/business-and-finance/finance-and-economics/accounting-tax-and-fintech-compliance.md
Rule: Summing multi-currency invoice entries directly or converting historical transactions at today's FX rate distorts past revenue reports and breaks period-close reconciliation. Store immutable transaction-date exchange rates alongside both native and reporting currency amounts.
Source Context: Multi-currency fintech ledger and monthly revenue reconciliation
Evidence: Re-running prior-quarter revenue reports produces shifting totals every month whenever current spot exchange rates move.
