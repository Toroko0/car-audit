# Candidate: Checkout Form Double-Click Duplicate Charge Prevention

Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Rapidly clicking checkout submit buttons before in-flight network requests resolve sends duplicate payment authorization requests to gateways. Disable submit buttons on click and bind a persistent idempotency key.
Source Context: E-commerce checkout payment form submission handler
Evidence: Rapid double-clicking on Pay button triggered two concurrent payment requests and charged customer twice.
