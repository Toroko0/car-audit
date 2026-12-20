# Candidate: DOM Node Leak on Detached Event Listeners

Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Failing to remove event listeners on the window or document objects when a component unmounts prevents the garbage collector from freeing the detached DOM nodes, leading to severe memory leaks over time.
Source Context: Memory Management
Evidence: A single page app consumes gigabytes of memory after navigating between routes multiple times, as stale global event listeners hold references to unmounted components.
