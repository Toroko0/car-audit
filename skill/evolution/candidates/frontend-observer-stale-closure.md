# Candidate: Observer Stale State Closure
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Use `useRef` to store the latest state variables if you need to access them inside an IntersectionObserver callback, avoiding stale closures.
Source Context: Analytics impression tracker
Evidence: The impression tracking fired with a `userId` of `null` because the observer callback was initialized before the auth fetch completed.
