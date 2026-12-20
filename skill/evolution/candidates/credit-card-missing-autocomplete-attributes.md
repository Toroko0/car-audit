# Candidate: Credit Card Missing Autocomplete Attributes
Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Explicitly assign standard `autocomplete` attributes (`cc-name`, `cc-number`, `cc-exp`, `cc-csc`) to payment form inputs to support secure browser password manager autofill.
Source Context: Payment card input fields in checkout wizard
Evidence: Checkout conversion rates dropped by 12% because browsers failed to autofill credit card numbers due to omitted `autocomplete` attributes on input elements.
