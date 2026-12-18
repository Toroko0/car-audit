# Candidate: Unit-based Line Height Collapse
Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Always use unitless numbers for `line-height` (e.g., `line-height: 1.5`) rather than percentages or ems to ensure correct inheritance across varying font sizes.
Source Context: Global typography styles
Evidence: Nested headings inherited a fixed 20px line-height from the body, causing lines of text in the H1 to overlap completely.
