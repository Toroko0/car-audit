# Candidate: React Context Provider Un-memoized Value Re-render Cascade

Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Passing inline object literals or inline functions as React Context value props causes every consuming component to re-render on every parent render. Wrap Context provider value objects in useMemo.
Source Context: React global state Context provider
Evidence: Modifying a theme color state caused 200 unrelated child components to re-render due to un-memoized Context value object.
