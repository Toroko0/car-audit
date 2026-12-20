# Candidate: Nested Scroll Restoration
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Manually capture and restore `scrollTop` values for internal overflowing `<div>` containers, as browsers only natively restore scroll position for the main `window`.
Source Context: Complex dashboard layout
Evidence: When returning from a detail view, the main page scroll was preserved, but the internal sidebar list reset to the top.
