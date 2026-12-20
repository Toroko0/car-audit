# Candidate: Sequential Mid-Cycle Plan Toggles Round Proration Credits Upward
Target: playbooks/business-and-finance/finance-and-economics/billing-and-dunning-flows.md
Rule: Calculating mid-cycle subscription upgrades and downgrades sequentially from mutable invoice lines lets rapid plan toggling accumulate rounding drift or negative net balances. Compute proration atomically from the immutable anchor billing period and cap issued credits at net charges paid.
Source Context: Recurring subscription billing engine supporting self-serve plan changes
Evidence: Alternating between monthly tiers multiple times within a single billing day yields cumulative credit adjustments exceeding the original charge.
