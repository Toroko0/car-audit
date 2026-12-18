# Candidate: Promo Code Coupon Case Sensitivity Validation Failure

Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Validating promo codes using strict case equality rejects valid user promo inputs typed in lowercase. Normalize promo code input strings to uppercase and trim whitespace prior to coupon API validation.
Source Context: E-commerce checkout promo code input handler
Evidence: Lowercase entry save20 failed validation while uppercase code SAVE20 was active in database.
