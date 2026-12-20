# Candidate: Zustand Selector Object Allocation Loop
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: When writing custom state selectors in global stores, avoid returning newly allocated object literals or arrays directly, as reference inequality on every store update triggers infinite component re-renders.
Source Context: Global state management store and component selector hooks
Evidence: Component re-rendered continuously in an infinite loop because the selector returned an unmemoized object `{ user, settings }`, creating a new reference on every notification.
