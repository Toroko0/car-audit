# Candidate: ResizeObserver Loop Limit
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Avoid mutating the dimensions of an element inside its own ResizeObserver callback to prevent "ResizeObserver loop limit exceeded" errors and layout loops.
Source Context: Responsive container component
Evidence: The browser threw continuous exceptions and froze because the component kept adding 1px to its height every time it was resized.
