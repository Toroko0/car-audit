# Candidate: Mobile Viewport Height (vh) Bug
Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Use `dvh` (dynamic viewport height) or `svh` instead of `vh` to prevent layouts from being hidden beneath mobile browser address bars that expand/collapse.
Source Context: Full-screen mobile modal
Evidence: The "Save" button at the bottom of the modal was inaccessible on Safari because `100vh` did not account for the bottom navigation bar.
