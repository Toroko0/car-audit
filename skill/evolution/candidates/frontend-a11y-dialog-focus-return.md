# Candidate: Lost Focus on Modal Close
Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Programmatically return keyboard focus to the exact button that opened the modal when the modal is closed to maintain the user's position.
Source Context: Delete confirmation modal
Evidence: When the user closed the modal, focus reset to the top of the document, forcing them to tab 50 times to get back to their previous position.
