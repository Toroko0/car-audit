# Candidate: Client-Side ReDoS Freeze
Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Avoid heavily nested quantifiers (e.g., `(a+)+$`) in client-side form validation Regex to prevent ReDoS (Regular Expression Denial of Service) browser lockups.
Source Context: Email input validation
Evidence: Pasting a specific 40-character invalid email address into the input froze the entire browser tab for 15 seconds.
