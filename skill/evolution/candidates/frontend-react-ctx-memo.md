# Candidate: Context Value Identity
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Always wrap objects and arrays passed to React Context Providers in useMemo to prevent unnecessary re-renders of all consumers.
Source Context: Global theme context
Evidence: Typing in a completely unrelated input field caused the entire app to re-render due to a new object reference in the Provider.
