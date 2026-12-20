# Candidate: Shipping Method Price Recalculation Desynchronization
Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: When a user changes the shipping method dynamically (e.g., from Standard to Express), the frontend must properly await the backend recalculation before unlocking the payment submission button, ensuring the checkout total matches the authorized amount.
Source Context: Dynamic checkout totals and shipping method
Evidence: Payment authorized for incorrect total due to race condition between shipping method selection network request and user rapidly submitting payment.
