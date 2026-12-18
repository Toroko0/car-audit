# Candidate: Hardcoded Hex Colors
Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Strictly map all UI colors to semantic design tokens (e.g., surface-primary) to enable robust dark mode and theme switching.
Source Context: Legacy component styles
Evidence: Switching to dark mode left the text completely invisible because a component hardcoded a dark grey hex value.
