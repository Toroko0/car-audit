# Candidate: Design Token Hardcoding Drift
Target: playbooks/technology/software/design-systems-and-a11y.md
Rule: Overriding global design system CSS variables with hardcoded color hex values inside local component stylesheets causes visual theme inconsistencies and breaks dark mode toggling. Fix: Enforce linter rules (stylelint-declaration-strict-value) that forbid hardcoded hex colors and mandate semantic design token usage.
Source Context: building a reusable component library for an enterprise design system.
Evidence: The newly deployed modal card renders a white background in dark mode because a developer hardcoded #FFFFFF instead of using ar(--color-surface-primary).
