# Candidate: SaaS Leap Year Proration
Target: playbooks/business-and-finance/strategy-and-product/pricing-and-packaging.md
Rule: Calculating subscription proration based on strict calendar days during February in a leap year causes unexpected billing discrepancies for mid-month upgrades. Fix: Use a standardized day-count convention (e.g., 30/360) for all monthly billing proration.
Source Context: upgrading a user from basic to premium on February 28th.
Evidence: Customer receives an invoice with a bizarre fraction because the engine calculates using 28 days instead of 29.
