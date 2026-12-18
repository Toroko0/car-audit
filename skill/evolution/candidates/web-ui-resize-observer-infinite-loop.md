# Candidate: ResizeObserver Infinite Loop Cascade

Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: When handling ResizeObserver callbacks that modify DOM layout or component state, ensure the resulting changes do not trigger a subsequent resize of the observed element; otherwise, it creates an infinite feedback loop resulting in a ResizeObserver loop limit exceeded error.
Source Context: Frontend UI dynamic grid layout component
Evidence: Browser console flooded with ResizeObserver loop limit exceeded errors and the tab froze because the resize callback continuously modified the container's padding, which triggered another resize event.
