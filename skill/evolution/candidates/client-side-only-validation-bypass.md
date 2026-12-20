# Candidate: Client-Side Only Validation Bypass
Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Never rely exclusively on client-side JavaScript validation for checkout and form submissions; always enforce identical backend validation rules to prevent malformed data insertion.
Source Context: Checkout form validation logic and API submission handler
Evidence: Attackers bypassed frontend JavaScript validation checks by sending raw JSON requests directly to the checkout API endpoint, injecting negative line item quantities.
