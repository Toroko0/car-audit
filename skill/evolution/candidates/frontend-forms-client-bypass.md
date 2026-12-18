# Candidate: Client-Side Validation Reliance
Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Treat client-side form validation purely as a UX enhancement; always enforce strict data validation on the server boundary.
Source Context: User registration form
Evidence: An attacker bypassed the maximum password length by removing the HTML attribute, causing a database truncation error.
