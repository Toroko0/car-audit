# Candidate: Un-disconnected Observers
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Call `observer.disconnect()` in the React `useEffect` cleanup function to prevent memory leaks and zombie callbacks from orphaned IntersectionObservers.
Source Context: Infinite scroll implementation
Evidence: Navigating through 10 pages created 10 active IntersectionObservers that fired callbacks endlessly in the background.
