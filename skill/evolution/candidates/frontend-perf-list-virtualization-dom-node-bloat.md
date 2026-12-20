# Candidate: Un-windowed Large List Infinite DOM Node Inflation

Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Rendering thousands of DOM nodes in long lists without virtualization or windowing slows scrolling FPS and causes memory leaks. Virtualize lists exceeding 100 items using virtualization libraries.
Source Context: Large data table and feed rendering component
Evidence: Rendering 5,000 table rows created 45,000 DOM nodes, dropping scroll frame rate to 12 FPS.
