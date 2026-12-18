# Candidate: Shopping Cart Item Quantity Negative Value Boundary Defect

Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Accepting negative or zero quantity inputs in shopping cart update forms allows malicious clients to manipulate cart subtotals into negative balances. Enforce strict quantity >= 1 integer boundary validation.
Source Context: Shopping cart quantity updater and validation schema
Evidence: Submitting quantity -2 for a 100 dollar item subtracted 200 dollars from cart total balance.
