# Candidate: IME Enter Key Submission
Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Check the `event.isComposing` flag on keydown handlers to prevent the Enter key from submitting the form while the user is confirming an IME character.
Source Context: Chat message input field
Evidence: Pressing Enter to select a Kanji character sent a half-finished message to the chat room immediately.
