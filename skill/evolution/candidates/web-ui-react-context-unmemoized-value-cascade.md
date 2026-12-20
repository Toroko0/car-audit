# Candidate: React Context Unmemoized Value Cascade

Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: When providing a context value object or array, wrap it in useMemo; otherwise, parent re-renders create a new object reference, causing deep consumers to re-render unnecessarily and degrading performance.
Source Context: React global state management wrapper components
Evidence: Performance profiling showed deep component trees re-rendering entirely due to unmemoized context values.
