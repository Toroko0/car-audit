# Candidate: Floating-Point Cart Math Causes Cent Rounding Drift
Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Computing cart totals and tax in floating-point dollars (`0.1 + 0.2`) displays precision artifacts and mismatches backend totals; perform all UI currency arithmetic in integer minor units (cents).
Source Context: E-commerce cart and checkout summary
Evidence: IEEE 754 binary floats cannot represent base-10 decimals exactly, causing off-by-one-cent UI discrepancies.
