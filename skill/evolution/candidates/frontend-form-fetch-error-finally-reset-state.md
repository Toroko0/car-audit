# Candidate: Form Submission Network Error Permanent Spin
Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Catching form submission network errors without re enabling inputs locks form in permanent submitting state -> Reset submission state in finally block to allow user retry on network failure.
Source Context: Multi step registration form executing API submission fetch requests
Evidence: Network timeout during form POST leaves submit button disabled and loading spinner spinning without error message
