# Candidate: Missing Component Unmount Event Listener Cleanup
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Registering global window event listeners on component mount without removing them on unmount causes memory leaks -> Return cleanup function calling removeEventListener in useEffect hook.
Source Context: Single page application UI component listening to global window resize or scroll events
Evidence: Navigating between routes retains detached component event handlers causing memory leaks and duplicate execution
