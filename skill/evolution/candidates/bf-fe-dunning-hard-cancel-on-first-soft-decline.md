# Candidate: Subscription Dunning Canceling on First Soft Card Decline
Target: playbooks/business-and-finance/finance-and-economics/billing-and-dunning-flows.md
Rule: When recurring billing cancels a subscription immediately on a first soft payment decline without smart retries and card-update notices, involuntary churn spikes; run a 14-day retry schedule with pre-dunning reminders.
Source Context: Subscription billing audit
Evidence: Immediate cancellation on transient bank declines caused avoidable involuntary MRR churn.
