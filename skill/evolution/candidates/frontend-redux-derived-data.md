# Candidate: Duplicated Derived State
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Use memoized selectors (e.g., Reselect) to compute derived data on the fly rather than storing duplicate, pre-calculated arrays in the store.
Source Context: List filtering in Redux
Evidence: The store became out of sync because the developer updated the `items` array but forgot to manually update the `filteredItems` array in the reducer.
