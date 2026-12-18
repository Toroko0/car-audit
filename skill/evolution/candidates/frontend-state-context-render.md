# Candidate: Unmemoized Context Provider
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Memoize complex object values provided to React Context to prevent cascading re-renders across the entire component tree.
Source Context: Global state context provider
Evidence: Typing in a deeply nested input caused the entire application to re-render, creating noticeable input lag.
