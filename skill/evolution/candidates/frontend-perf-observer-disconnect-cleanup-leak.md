# Candidate: IntersectionObserver Listener Unobserve Memory Leak

Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Creating IntersectionObserver or ResizeObserver instances in components without calling observer.disconnect() on unmount leaks DOM node references. Disconnect all observers in component cleanup hooks.
Source Context: Lazy image loader and scroll observer hook
Evidence: Heap snapshot diff revealed 500 detached DOM elements retained by active IntersectionObserver callbacks.
