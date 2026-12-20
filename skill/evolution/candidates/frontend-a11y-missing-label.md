# Candidate: Missing Explicit Labels
Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Always associate an explicit `<label>` with every form input using the `htmlFor`/`id` attributes, never rely solely on the `placeholder` attribute.
Source Context: Search input field
Evidence: Screen reader users heard "Edit text" with no context because the placeholder disappeared on focus and no label existed.
