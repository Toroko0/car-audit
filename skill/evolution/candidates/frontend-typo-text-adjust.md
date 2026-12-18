# Candidate: Mobile Text Size Inflation
Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Set `text-size-adjust: 100%` on the body element to prevent iOS Safari from arbitrarily blowing up text sizes when rotating to landscape mode.
Source Context: Mobile responsive layout
Evidence: Turning the iPhone sideways caused the navigation links to become massive, breaking the header layout.
