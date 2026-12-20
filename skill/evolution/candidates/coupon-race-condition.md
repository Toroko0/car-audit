# Candidate: Checkout Coupon Code Race Condition Discount Override
Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Applying multiple coupon codes simultaneously via concurrent requests might lead to race conditions where the system applies exclusive discounts together. Validate cart state atomically.
Source Context: Checkout cart discount application
Evidence: Multiple exclusive discounts applied when concurrent network requests bypass the exclusivity check.