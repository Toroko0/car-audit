# Candidate: Stuck Hover Animation on Touch
Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Wrap hover-triggered CSS animations in `@media (hover: hover)` to prevent them from executing and sticking permanently on touch devices.
Source Context: Interactive button effect
Evidence: Tapping the button on an iPad triggered the scale-up hover animation, which remained stuck until the user tapped elsewhere.
