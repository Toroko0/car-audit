# Candidate: Missing Subgrid Fallback
Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Provide graceful `@supports` fallbacks for `grid-template-columns: subgrid`, as it is not fully supported in older enterprise browsers.
Source Context: Complex nested card layout
Evidence: The pricing table completely lost its alignment on an older version of Safari because it did not understand the `subgrid` keyword.
