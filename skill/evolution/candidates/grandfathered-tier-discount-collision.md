# Candidate: Grandfathered Tier Discount Collision
Target: playbooks/business-and-finance/strategy-and-product/pricing-and-packaging.md
Rule: Applying a flat percentage marketing discount to a legacy grandfathered tier can inadvertently reduce the price below the unit cost. Fix: Enforce a hard minimum price floor check in the billing engine before finalizing any stacked discounts.
Source Context: migrating old subscribers to a new billing platform during a promotional period.
Evidence: Users on the legacy /mo plan apply a 50% off coupon, generating active subscriptions at a loss.
