# Candidate: Catastrophic Backtracking Regex
Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Audit complex regular expressions used for client-side email or URL validation to prevent Regular Expression Denial of Service freezes.
Source Context: Email format validation logic
Evidence: Pasting a highly specific 50-character string into the email input froze the browser tab for 10 seconds.
