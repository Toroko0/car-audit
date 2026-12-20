# Candidate: Guest Checkout Session Expiration Cart Loss
Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Guest checkout sessions may expire during a long checkout process (e.g., finding credit card, checking address). Provide a visual warning before session expiry and gracefully save or restore cart state using local storage to prevent data loss.
Source Context: Guest cart session management
Evidence: Users return to an empty cart or encounter a 401 error upon submitting payment due to a silently expired background session.