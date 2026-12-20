# Candidate: Focus Trap in Hidden Element
Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Never apply aria-hidden="true" to focusable elements, as it creates focus traps for screen reader users.
Source Context: Off-canvas navigation menu
Evidence: Screen reader users tabbed into the hidden menu but heard no context, effectively trapping their navigation.
