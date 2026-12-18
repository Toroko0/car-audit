# Candidate: Massive Redux Payloads
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Store only normalized references (IDs) and essential UI state in Redux; avoid dumping 50MB raw API responses directly into the global store.
Source Context: Redux store configuration
Evidence: The Redux DevTools extension completely crashed the browser tab because it could not serialize the massive 50MB JSON object.
