# Candidate: Billing Dunning Retrying Expired Card Identically
Target: playbooks/business-and-finance/finance-and-economics/billing-and-dunning-flows.md
Rule: Retrying hard-decline codes such as stolen, closed, or invalid account repeatedly wastes gateway fees and never recovers funds. Branch retries strictly on soft declines and prompt card updates immediately for hard declines.
Source Context: Automated subscription dunning logic
Evidence: Payment processor flags elevated decline fees from repeated retries on closed virtual cards.
