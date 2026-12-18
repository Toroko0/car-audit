# Candidate: Canvas Memory Leak
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Explicitly set canvas width and height to 0 and remove it from the DOM when destroying WebGL contexts to force garbage collection.
Source Context: Data visualization dashboard
Evidence: Navigating between charts crashed the browser tab after 10 minutes because old WebGL contexts were kept alive by detached DOM nodes.
