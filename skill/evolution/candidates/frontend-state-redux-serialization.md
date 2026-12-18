# Candidate: Non-Serializable State
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Never store non-serializable values like Promises, class instances, or DOM elements in global state managers.
Source Context: Global application state
Evidence: Saving a file blob to the store broke time-travel debugging and caused persistence middleware to crash.
