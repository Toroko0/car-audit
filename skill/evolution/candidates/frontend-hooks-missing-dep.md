# Candidate: Missing Effect Dependency
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Strictly adhere to exhaustive-deps linting rules to ensure effect hooks re-run when referenced state or props change.
Source Context: Data fetching component
Evidence: The component displayed stale data for the previous user because the user ID prop was missing from the effect array.
