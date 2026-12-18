# Candidate: Detached DOM Event Listeners
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Always remove event listeners attached to the window or document body during component unmount phases to prevent memory leaks.
Source Context: Custom dropdown click-outside handler
Evidence: The application consumed 2GB of RAM after an hour because unmounted dropdowns left detached DOM nodes in memory.
