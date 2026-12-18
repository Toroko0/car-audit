# Candidate: Missing ARIA Grid Navigation
Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Implement strict keyboard arrow-key navigation and roving tabindex if designating a component with `role="grid"` for complex, spreadsheet-like interactions.
Source Context: Interactive financial data grid
Evidence: Keyboard users became trapped in the first cell of the data grid because the developer added `role="grid"` but forgot to implement arrow-key movement.
