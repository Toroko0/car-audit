# Candidate: Accessible Disclosure Accordion aria-expanded State Mismatch

Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Toggling DOM visibility of accordion panels without updating aria-expanded attributes on trigger buttons keeps screen readers out of sync. Update aria-expanded attributes synchronously on click events.
Source Context: Accessible UI component library disclosure menu component
Evidence: Screen reader announced accordion panel as collapsed while content was visually expanded on screen.
