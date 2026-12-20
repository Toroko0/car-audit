# Candidate: CSS Outline None Focus Indicator Removal Accessibility Violation

Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Setting outline none or outline 0 on interactive elements without providing a replacement focus-visible style leaves keyboard users with no visible focus indicator. Always supply an explicit high-contrast focus ring.
Source Context: Frontend design system CSS reset and button primitives
Evidence: Keyboard users tabbing through interactive form controls could not visually locate active focus.
