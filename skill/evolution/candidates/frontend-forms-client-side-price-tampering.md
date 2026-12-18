# Candidate: Client-Side Form Total Price Tampering Validation Vulnerability

Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Trusting client-submitted cart prices or discount amounts in checkout request payloads allows attackers to manipulate purchase totals. Calculate order totals exclusively on the backend from database product catalogs.
Source Context: E-commerce shopping cart checkout payload builder
Evidence: Modifying total_cents field to 100 in browser DevTools allowed purchasing a 500 dollar item for 1 dollar.
