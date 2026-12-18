# Candidate: Dangling Message Channels
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Close MessageChannel ports explicitly when communication between the main thread and the Service Worker is complete to prevent memory leaks.
Source Context: Client to Service Worker communication
Evidence: Repeatedly requesting cached assets via message channels leaked ports, eventually crashing the Service Worker process.
