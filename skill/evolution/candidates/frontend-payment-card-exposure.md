# Candidate: Raw PAN Exposure in State
Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Never store raw Primary Account Numbers (PANs) or CVVs in React state or Redux; always use secure, iframe-based tokenization elements (like Stripe Elements).
Source Context: Custom checkout form implementation
Evidence: A third-party analytics script scraped the Redux store and successfully exfiltrated raw credit card numbers from the client.
