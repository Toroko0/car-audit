# Candidate: Retrying Hard Card Declines Generates Processor Penalties
Target: playbooks/business-and-finance/finance-and-economics/billing-and-dunning-flows.md
Rule: Differentiate soft declines from hard declines in subscription dunning workflows and halt automatic retries immediately on hard codes such as stolen card or closed account. Blindly retrying hard declines triggers network penalty fees and degrades merchant authorization rates.
Source Context: Recurring subscription billing engine retrying all failed invoices on a fixed schedule
Evidence: A billing retry loop continued submitting stolen-card and closed-account transactions over thirty days, incurring avoidable network decline fees until hard decline codes were routed straight to customer payment-method update prompts.
