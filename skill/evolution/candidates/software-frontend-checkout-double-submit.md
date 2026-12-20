# Candidate: Checkout Form Double-Submit Without Idempotency Key
Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Allowing repeated form submissions on slow networks without disabling the submit control and sending a client-generated idempotency key creates duplicate orders or charges. Disable the submit button immediately and attach a unique idempotency key per checkout attempt.
Source Context: Web checkout and payment submission flow
Evidence: Rapid double-clicks on a slow connection dispatch two concurrent POST requests that both charge the customer
