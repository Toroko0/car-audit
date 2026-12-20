# Candidate: Lost Unsaved Form Data
Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Implement the `beforeunload` event and a React Router block to warn users before they navigate away from a form with dirty, unsaved state.
Source Context: Long-form data entry page
Evidence: A user lost 45 minutes of data entry because they accidentally pressed the browser back button and the SPA routed them away instantly.
