# Candidate: Currency Minor-Unit Floating-Point Rounding Error

Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Storing or formatting currency values using floating-point numbers introduces fractional penny discrepancies in checkout subtotals. Store currency values exclusively as integer minor units like cents.
Source Context: Checkout form price calculation and formatting module
Evidence: Adding 3 item prices in float format produced a total display error of 10.000000000000002 dollars.
