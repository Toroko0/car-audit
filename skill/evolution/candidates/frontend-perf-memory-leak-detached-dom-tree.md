# Candidate: Detached DOM Tree Subtree Closure Memory Retention

Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Retaining references to unmounted DOM elements in global variables or closures prevents garbage collection of entire detached DOM subtrees. Nullify references to unmounted DOM nodes in cleanup routines.
Source Context: Custom DOM tooltip and dropdown portal manager
Evidence: Memory heap snapshot revealed 20MB of detached DOM nodes retained by active event listener closure scope.
