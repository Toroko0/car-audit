# Candidate: Unmounted Component Async Callback State Setter Warning

Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Invoking component state setters from async promise callbacks after a component has unmounted triggers React memory leak warnings and unexpected state updates. Use cleanup flags to skip state updates on unmounted components.
Source Context: React asynchronous data fetching hook
Evidence: Rapid route navigation logged Can't perform a React state update on an unmounted component in browser console.
