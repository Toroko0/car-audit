# Candidate: Combobox Active Descendant Selection State Mismatch

Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Managing combobox listbox selection via aria-activedescendant without synchronizing DOM focus attributes or option element IDs causes screen readers to read outdated list item selections; update aria-activedescendant on arrow navigation and maintain matching item DOM IDs.
Source Context: Accessible autocomplete combobox design system component
Evidence: Screen reader announced search option two as selected while visual focus outline moved to option three due to mismatched element ID assignment.
