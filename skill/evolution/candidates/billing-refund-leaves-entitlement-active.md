# Candidate: Billing Systems Issuing Refund Without Revoking Entitlements
Target: playbooks/business-and-finance/finance-and-economics/billing-and-dunning-flows.md
Rule: Processing payment refunds or chargebacks in the billing dashboard without firing corresponding entitlement-revocation webhooks leaves refunded accounts retaining paid tier access indefinitely. Tie every refund and dispute state transition directly to automated license downgrade events.
Source Context: saas billing entitlement sync
Evidence: Refunded accounts continue consuming premium compute quotas whenever manual processor refunds bypass application webhooks.
