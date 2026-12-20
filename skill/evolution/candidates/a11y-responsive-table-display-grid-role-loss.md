# Candidate: Responsive Data Table Display Grid ARIA Role Loss

Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Applying display grid or display flex to HTML table tags for responsive layout overrides native table accessibility tree roles; re-apply explicit ARIA table, row, and cell roles when overriding table CSS display properties.
Source Context: Design system responsive data grid component
Evidence: Screen reader announced tabular data as unstructured text blocks after CSS display grid was applied to table element for mobile viewport.
