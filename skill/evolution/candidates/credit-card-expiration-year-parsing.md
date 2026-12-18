# Candidate: Credit Card Expiration Year Format Parsing Failure
Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Entering a two-digit year where a four-digit year is expected (or vice versa) can cause client-side validation to mistakenly mark a valid card as expired, or cause backend processing errors. Force strict numeric masking and year bounds (e.g. 2 digits mapped to current century or explicit 4 digits).
Source Context: Payment card expiration date input
Evidence: Payments declined or validation trapped in endless loops when year formats ambiguously parse 20XX vs XX.