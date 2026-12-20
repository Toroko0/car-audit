# Candidate: Lazy Route Without Suspense and ErrorBoundary Crashes
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Lazy-loading route components with `React.lazy()` without a `<Suspense>` boundary or error boundary crashes the app when a chunk fails to load on flaky networks; wrap lazy routes in `<Suspense>` and a retryable ErrorBoundary.
Source Context: Code-split SPA router
Evidence: Dynamic `import()` rejections from offline transitions or stale deploys throw uncaught render errors without an ErrorBoundary.
