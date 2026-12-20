# Candidate: Checkout Double Click Duplicate Payment Submission
Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Submitting checkout forms without disabling submit button on initial click triggers duplicate payment requests -> Set pending state and disable button immediately on form submit handler.
Source Context: Payment checkout form handling credit card transaction submission
Evidence: Rapid double clicking on pay button triggers concurrent payment API invocations resulting in double charging
