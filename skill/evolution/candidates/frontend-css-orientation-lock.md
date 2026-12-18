# Candidate: Orientation Breakpoint Clashes
Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Prioritize width-based breakpoints (`min-width`) over `orientation: landscape` media queries to support responsive layouts on tablets and foldable devices accurately.
Source Context: iPad responsive layout
Evidence: The layout broke on an iPad Pro in portrait mode because the CSS incorrectly assumed all large screens were landscape.
