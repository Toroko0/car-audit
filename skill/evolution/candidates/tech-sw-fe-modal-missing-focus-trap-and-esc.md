# Candidate: Modal Dialog Missing Focus Trap and Escape Handler
Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: When a custom modal dialog opens without trapping Tab focus inside the dialog and restoring focus to the trigger element on Escape or close, keyboard users tab into hidden background links; implement focus trapping, Escape dismissal, and trigger focus restoration.
Source Context: Frontend accessibility audit
Evidence: Keyboard-only users lost focus behind the backdrop overlay when tabbing past the modal's last button.
