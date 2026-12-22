# Candidate: Dunning Retries Without Card Updater Lose Recoverable Revenue
Target: playbooks/business-and-finance/finance-and-economics/billing-and-dunning-flows.md
Rule: Retrying a failed subscription charge repeatedly on an expired card triggers soft declines until forced cancellation even when the issuing bank has already issued a replacement number. Enable network account updater services before dunning starts and vary retry timing across billing cycles.
Source Context: recurring subscription billing operations
Evidence: Failed renewal retries dropped noticeably after enabling automatic card network updates prior to the first retry window.
