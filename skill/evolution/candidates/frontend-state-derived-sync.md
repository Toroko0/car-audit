# Candidate: Duplicate Derived State
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Calculate derived data directly during render rather than synchronizing multiple pieces of local state via effect hooks.
Source Context: List filtering logic
Evidence: Updating a filter caused a noticeable flicker because the filtered list state lagged behind the raw list state.
