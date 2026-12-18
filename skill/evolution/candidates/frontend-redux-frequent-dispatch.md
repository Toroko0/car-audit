# Candidate: High-Frequency Dispatches
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Debounce or throttle high-frequency events (like window resize, scroll, or rapid typing) before dispatching them to the global state store.
Source Context: Mouse tracking feature
Evidence: Dispatching a Redux action on every `mousemove` event caused the entire React component tree to re-calculate 60 times per second, melting the CPU.
