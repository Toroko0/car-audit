# Candidate: Payment Form Credit Card PAN Plaintext Logging PCI Leak

Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Logging form submission objects or analytics events on checkout payment forms leaks raw credit card Primary Account Numbers to browser console and telemetry logs. Exclude payment card fields from form logging objects.
Source Context: Checkout form analytics event tracking and debug logger
Evidence: Browser console logged raw credit card number and CVV in telemetry payload during checkout submission.
