# Candidate: Dunning Retries Without Card Updater
Target: playbooks/business-and-finance/finance-and-economics/billing-and-dunning-flows.md
Rule: Retrying failed subscription charges on fixed intervals without enabling automatic network card-account updater causes avoidable involuntary churn on reissued cards; integrate card updater tokens and send pre-expiry notices before the renewal cycle.
Source Context: Recurring subscription billing recovery flow
Evidence: Over a third of declined renewals came from expired or reissued cards that recovered automatically once network updater webhooks refreshed credentials.
