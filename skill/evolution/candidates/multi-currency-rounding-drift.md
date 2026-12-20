# Candidate: Multi Currency Rounding Drift
Target: playbooks/business-and-finance/strategy-and-product/pricing-and-packaging.md
Rule: Converting cart item prices between currencies using standard floating-point arithmetic introduces fractional cent rounding errors that cause cart totals to mismatch line item sums. Fix: Perform all monetary calculations using arbitrary-precision decimal types (like BigDecimal) and apply banker's rounding at the item level.
Source Context: calculating tax and total pricing for international e-commerce orders.
Evidence: The customer's credit card is charged .01, but the itemized receipt sums to .00, causing reconciliation errors in the ERP ledger.
