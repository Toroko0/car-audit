# Candidate: Synchronous Layout Thrashing
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Batch DOM reads (e.g., getBoundingClientRect) before DOM writes to avoid synchronous layout thrashing and forced reflows.
Source Context: Sticky header scroll listener
Evidence: Scrolling was extremely janky because the handler alternated reading offsetTop and writing styles in a loop.
