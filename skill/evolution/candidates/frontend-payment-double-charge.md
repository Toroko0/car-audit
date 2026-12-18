# Candidate: Double Charge on Network Drop
Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Generate a unique idempotency key on the client side when the checkout page mounts, and send it with all payment submission requests to prevent double charges.
Source Context: Payment submit handler
Evidence: The user clicked "Pay", the connection dropped, they clicked "Pay" again, and were charged $500 twice.
