# Candidate: Multi-Tab Auth Desync
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Listen to the `storage` event or use a `BroadcastChannel` to synchronize login/logout state across all open browser tabs instantly.
Source Context: User logout functionality
Evidence: A user logged out in Tab A, but Tab B remained open and active, leading to confusing 401 errors when they tried to interact with it.
