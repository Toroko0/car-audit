# Candidate: Multi-Tab Session Logout Sync Cross-Tab Authorization Leak

Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Logging out of a web application in one browser tab without synchronizing authentication state across open tabs allows secondary tabs to execute unauthorized mutations. Listen to storage events to sync logout state.
Source Context: Multi-tab session manager and storage sync listener
Evidence: Logging out in Tab 1 left Tab 2 active, allowing users to submit mutations until 401 interceptors fired.
