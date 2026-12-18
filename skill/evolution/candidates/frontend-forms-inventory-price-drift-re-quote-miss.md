# Candidate: Multi-Step Checkout Cart Inventory Price Drift Miss

Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Capturing payment using initial cart prices without re-validating item stock and price changes prior to checkout finalization charges stale amounts. Re-quote cart items and verify inventory availability immediately before payment capture.
Source Context: Checkout session payment intent capture handler
Evidence: Price increase occurring while user spent 15 minutes entering shipping address resulted in under-charging order.
