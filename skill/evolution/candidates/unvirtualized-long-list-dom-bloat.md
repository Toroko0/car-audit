# Candidate: Unvirtualized Long List DOM Bloat
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Implement list windowing or virtual scrolling when rendering lists exceeding 100 items to prevent massive DOM node accumulation, high memory consumption, and frame drop jank during scrolling.
Source Context: Data grid and activity feed rendering thousands of table rows
Evidence: Rendering 5,000 raw DOM rows simultaneously caused scrolling frame rates to drop below 10 FPS and triggered browser unresponsive script warnings on mobile devices.