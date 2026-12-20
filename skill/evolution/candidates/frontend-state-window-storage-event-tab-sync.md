# Candidate: Storage Event Cross Tab State Desync
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Updating local application state without listening for window storage events causes open browser tabs to desynchronize -> Subscribe to window storage event to sync state across browser tabs.
Source Context: Single page web application persisting user authentication or theme state in browser storage
Evidence: User actions in one browser tab fail to reflect in open sibling tabs until manual page reload
