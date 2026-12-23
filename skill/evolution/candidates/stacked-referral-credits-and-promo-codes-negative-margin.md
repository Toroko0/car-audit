# Candidate: Stacked Buyer Promos and Seller Rebates Creating Negative Unit Economics

Target: playbooks/business-and-finance/finance-and-economics/marketplace-liquidity-and-take-rates.md
Rule: Combining uncapped buyer referral credits with concurrent seller commission rebates can drive net transaction take rates negative on high-volume orders. Enforce mutual exclusion flags and a minimum net-margin floor inside the checkout pricing engine before activating overlapping promotions.
Source Context: Two-sided marketplace checkout pricing and promotional discount stacking
Evidence: Platform payment architecture documentation recommends explicit fee calculation controls when reconciling buyer discounts, platform fees, and seller payouts on split transactions.
