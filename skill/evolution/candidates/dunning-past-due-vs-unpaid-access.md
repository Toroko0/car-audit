# Candidate: Separate past_due Grace Periods from unpaid Access Revocation
Target: playbooks/business-and-finance/finance-and-economics/billing-and-dunning-flows.md
Rule: Map subscription `past_due` status to a time-bounded grace period while Smart Retries run, and transition exhausted retries to `unpaid` (leaving future invoices in draft) or `canceled` to revoke product access rather than serving unpaid accounts indefinitely.
Source Context: Subscription billing webhook handler managing failed invoice renewals
Evidence: Leaving exhausted subscriptions in `past_due` continues generating open invoices and granting service access without payment, while hard declines never recover via retries alone.
