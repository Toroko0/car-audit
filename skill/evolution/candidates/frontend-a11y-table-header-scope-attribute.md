# Candidate: Data Table Header Scope Attribute Omission

Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Defining tabular data headers using th without explicit scope attributes leads to ambiguous screen reader cell navigation in multi-row tables. Provide explicit scope attributes on table header cells.
Source Context: Accessible data table component primitive
Evidence: Screen reader failed to announce column context when navigating data cells across complex table rows.
