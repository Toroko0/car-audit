# Candidate: Combobox Composite Widget Roving Tabindex Arrow Key Defect

Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Implementing composite dropdown widgets like Combobox without roving tabindex or aria-activedescendant forces screen reader users to tab through every item. Manage option focus via aria-activedescendant or Arrow keys.
Source Context: Accessible combobox and autocomplete UI primitive
Evidence: Tabbing into combobox required 50 Tab key presses to navigate through options instead of Arrow keys.
