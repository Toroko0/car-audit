# Candidate: Premature Error Validation
Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Validate inputs on the "blur" event initially, and only validate on "change" after the first error is shown, to avoid yelling at users while they type.
Source Context: Email input validation
Evidence: The field flashed bright red with "Invalid Email" the moment the user typed the very first letter.
