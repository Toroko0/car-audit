# Candidate: Dunning Retries Without Card Updater Lock Out Involuntary Churn
Target: playbooks/business-and-finance/finance-and-economics/billing-and-dunning-flows.md
Rule: Retrying expired or reissued cards on a fixed schedule without integrating network account-updater webhooks or smart retry windows exhausts attempt limits and cancels active subscribers needlessly. Pair automated card updater refreshes with grace-period notifications and targeted decline-code handling.
Source Context: recurring subscription billing recovery flow
Evidence: Hard-decline expired-card codes retried identically fail every attempt, whereas soft declines succeed when spaced across issuer settlement windows.
