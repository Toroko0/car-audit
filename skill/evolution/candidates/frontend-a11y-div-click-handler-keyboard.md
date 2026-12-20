# Candidate: Non-Semantic Div Click Listener Keyboard Inaccessibility

Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Attaching onClick handlers to non-interactive div or span elements without tabIndex and keyboard event listeners renders actions unreachable for keyboard users. Use native button or link elements for click interactions.
Source Context: Custom UI component library clickable card primitive
Evidence: Clicking custom card worked with mouse but pressing Tab skipped element and pressing Enter triggered nothing.
