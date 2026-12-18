# Candidate: Address Validation Normalization Bypass
Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Attackers may inject malicious characters or bypass shipping constraints by appending trailing spaces or zero-width joiners to address fields, bypassing frontend validators before normalization on the backend. Always normalize input before applying client-side validation logic.
Source Context: Shipping address form validation
Evidence: Shipping restrictions bypassed due to differing un-normalized string lengths or hidden unicode characters.