# Candidate: Billing Systems Lacking Proration Logic on Mid-Cycle Plan Upgrades
Target: playbooks/business-and-finance/finance-and-economics/billing-and-dunning-flows.md
Rule: Changing customer subscription tiers mid-billing-cycle without deterministic proration rules either double-charges the remaining period or grants unbilled days on the higher tier. Compute exact time-based credits and debits on one invoice ledger and preview the net prorated amount before confirming upgrades.
Source Context: saas subscription billing engine
Evidence: Unprorated mid-cycle upgrades trigger customer support disputes and manual invoice credit memos.
