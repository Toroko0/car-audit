# Candidate: ResizeObserver Loop Limit Exceeded Exception
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Modifying observed element dimensions inside ResizeObserver callback throws ResizeObserver loop limit exceeded -> Wrap size modifications in requestAnimationFrame or defer updates.
Source Context: Responsive UI layout component monitoring element width changes with ResizeObserver
Evidence: Unhandled ResizeObserver loop errors flood window onError logs and crash automated test execution
