# Candidate: Lost Table Semantics via CSS
Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Add explicit `role="table"`, `role="row"`, and `role="cell"` attributes if applying `display: block` or `display: flex` to native HTML `<table>` elements.
Source Context: Responsive data table
Evidence: Screen readers announced a complex data grid as plain, unstructured text because the responsive `display: flex` CSS wiped out the native table semantics.
