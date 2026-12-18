# Candidate: Anonymous Event Listener Memory Leak

Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: When attaching event listeners to global objects like window or document within a component lifecycle, do not use inline anonymous arrow functions; otherwise, the exact function reference is lost and cannot be removed during component unmount, causing memory leaks and duplicated event firing.
Source Context: Frontend React component lifecycle hooks
Evidence: A custom dropdown component kept firing click-outside events multiple times per click after being toggled open and closed repeatedly, eventually degrading browser performance due to unbound listeners.
