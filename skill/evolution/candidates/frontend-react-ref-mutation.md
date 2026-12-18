# Candidate: Mutating DOM via Refs
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Do not mutate DOM nodes directly using `ref.current.appendChild` or `classList.add` in React, as this desyncs the Virtual DOM and causes rendering crashes.
Source Context: Third-party library integration
Evidence: React threw an invariant violation error and crashed because a jQuery plugin modified the DOM structure that React was managing.
