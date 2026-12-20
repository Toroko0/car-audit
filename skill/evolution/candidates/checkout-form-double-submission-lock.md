# Candidate: Checkout Form Double-Submission Lock
Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Immediately disable checkout submission buttons and display loading indicators upon click to prevent rapid double-clicks from generating duplicate payment intent charges.
Source Context: E-commerce shopping cart checkout submission form
Evidence: Users rapid-clicking the 'Pay Now' button triggered two simultaneous Stripe payment intents, resulting in double-charging customer credit cards and triggering support disputes.
