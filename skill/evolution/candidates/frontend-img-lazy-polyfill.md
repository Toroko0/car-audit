# Candidate: Heavy JS Lazy Loaders
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Prefer native `loading="lazy"` over heavy JavaScript IntersectionObserver libraries for basic image lazy loading to reduce main thread execution time.
Source Context: Legacy codebase image loading
Evidence: A 50KB jQuery lazy-loading library blocked the main thread for 100ms on startup, a task the browser can now do natively for free.
