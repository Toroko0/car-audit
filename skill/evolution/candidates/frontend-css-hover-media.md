# Candidate: Hover Styles on Touch
Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Wrap `:hover` CSS pseudo-classes inside `@media (hover: hover) and (pointer: fine)` to prevent sticky hover states on touch-first mobile devices.
Source Context: Interactive button styling
Evidence: Tapping a button on iOS triggered the hover style, which frustratingly remained stuck on the screen until the user tapped elsewhere.
