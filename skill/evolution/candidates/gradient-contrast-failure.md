# Candidate: Gradient Contrast Failure
Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Overlaying white text on a vibrant CSS gradient without checking the minimum contrast ratio (4.5:1) at the lightest point of the gradient makes the text illegible for visually impaired users. Fix: Apply a semi-transparent dark overlay (
Source Context: designing a hero section for a SaaS landing page featuring a branded purple-to-pink gradient.
Evidence: Automated accessibility audits (like Lighthouse or axe-core) flag the text as violating WCAG AA contrast guidelines on the right side of the screen.
