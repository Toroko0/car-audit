# Candidate: Selector Reference Equality
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Ensure state selectors return primitive values or use shallow equality functions when returning objects to prevent infinite render loops in Zustand or Redux.
Source Context: React component subscribing to state
Evidence: The dashboard component re-rendered 60 times a second because the selector `state => ({ id: state.id })` created a new object reference every time.
