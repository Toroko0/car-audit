# Candidate: Credit Card Number Pre-Submit Luhn Algorithm Check

Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Submitting invalid credit card numbers to payment gateways without client-side Luhn algorithm validation wastes API network calls and delays error feedback. Validate card numbers against the Luhn checksum before submitting.
Source Context: Checkout credit card input validation utility
Evidence: Typo in card number sent unnecessary payment API request that failed with 400 Invalid Card error.
