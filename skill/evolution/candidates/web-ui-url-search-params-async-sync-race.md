# Candidate: URL Search Params Async Sync Race Condition

Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: When synchronizing local state with URL search parameters, handle asynchronous routing history updates properly; rapid sequential changes to local state can overwrite each other if the component relies on stale URL state before the history stack completes its update.
Source Context: Web frontend URL query string filter synchronization
Evidence: Rapidly toggling filter checkboxes caused only the last checkbox state to be persisted in the URL query parameters due to race conditions.
