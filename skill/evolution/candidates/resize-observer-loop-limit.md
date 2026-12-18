# Candidate: ResizeObserver Loop Limit Exceeded Crash

Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Modifying layout properties synchronously inside a ResizeObserver callback triggers infinite resize loops, causing the browser to throw ResizeObserver loop limit exceeded and halt rendering. Defer layout mutations or use requestAnimationFrame.
Source Context: Component Resizing
Evidence: A chart component adjusting its own container width within a ResizeObserver callback immediately triggers a recursive resize event, freezing the layout tree.
