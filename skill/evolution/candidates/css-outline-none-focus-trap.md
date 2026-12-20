# Candidate: CSS Outline None Focus Trap
Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Never apply global CSS `outline: none` without providing a distinct custom focus indicator using `:focus-visible`, because removing focus rings blocks keyboard navigation accessibility.
Source Context: Design system global CSS reset and button components
Evidence: Blind users navigating via screen reader could not determine which form button was currently active because a blanket `outline: none` style stripped all browser focus outlines.
