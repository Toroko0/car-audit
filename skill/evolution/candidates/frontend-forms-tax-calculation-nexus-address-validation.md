# Candidate: Sales Tax Calculation Address Zip Standardized Normalization Omission

Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Calculating sales tax on user-entered address strings without normalizing postal codes against official postal validation APIs produces incorrect tax rate quotes. Standardize shipping address postal codes prior to tax engine queries.
Source Context: Checkout shipping address tax engine integration
Evidence: Un-normalized 5-digit zip code missed 9-digit ZIP+4 tax district boundary, under-quoting local sales tax.
