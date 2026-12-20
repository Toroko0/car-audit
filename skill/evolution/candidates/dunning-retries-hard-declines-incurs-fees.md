# Candidate: Dunning Email Sequence Retries Hard-Declined Cards Indefinitely
Target: playbooks/business-and-finance/finance-and-economics/billing-and-dunning-flows.md
Rule: Retrying stolen, closed, or invalid-account hard declines on the same automatic schedule as temporary soft declines incurs gateway retry fees and risks card-network excessive-retry penalties. Separate hard declines immediately into customer payment-method update flows.
Source Context: Recurring subscription failed-payment dunning automation
Evidence: Automated retries keep hammering permanently closed cards, inflating processor fees without recovering revenue.
