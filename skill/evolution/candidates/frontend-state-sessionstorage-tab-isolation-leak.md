# Candidate: SessionStorage Tab Isolation State Sharing Expectation Defect

Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Storing user authentication session data in sessionStorage expecting it to share across browser tabs causes unexpected re-authentication prompts in newly opened tabs. Use localStorage with explicit expiry for cross-tab sessions.
Source Context: Single Page Application session storage manager
Evidence: Opening link in a new browser tab forced user to log in again because sessionStorage was isolated to original tab.
