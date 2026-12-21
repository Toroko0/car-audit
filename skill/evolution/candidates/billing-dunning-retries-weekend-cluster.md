# Candidate: Card Dunning Retries Clustered on Weekends
Target: playbooks/business-and-finance/finance-and-economics/billing-and-dunning-flows.md
Rule: When dunning retries fire on rigid 24-hour offsets, soft declines frequently re-fail during low-liquidity weekend windows; space retries across business days and align at least one attempt with typical payroll clearing dates.
Source Context: Subscription SaaS billing pipeline experiencing higher involuntary churn on end-of-month renewals
Evidence: Shifting the second retry attempt from Sunday to Tuesday morning raised recovery rates without increasing customer complaints.