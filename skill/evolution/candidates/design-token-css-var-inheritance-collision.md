# Candidate: Design Token CSS Property Inheritance Specificity Collision

Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Defining component design tokens as root CSS custom properties without scoping context overrides causes child components to inherit parent container variables; scope component-level token overrides to explicit wrapper attributes or shadow DOM roots.
Source Context: Design system dynamic theme token provider
Evidence: Nested light card inside dark container rendered low-contrast dark body text due to inheriting parent surface CSS variable overrides.
