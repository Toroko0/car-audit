# Candidate: Late Image Lazy Loading
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Configure a generous `rootMargin` (e.g., `200px`) on IntersectionObservers used for lazy-loading to ensure assets are fetched before they scroll into view.
Source Context: Lazy loaded image grid
Evidence: Users scrolling quickly were met with empty gray boxes because the images only started downloading exactly when they entered the viewport.
