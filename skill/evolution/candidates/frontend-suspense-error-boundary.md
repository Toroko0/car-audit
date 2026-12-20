# Candidate: Suspense Crashing App
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Always wrap `<Suspense>` boundaries inside an `<ErrorBoundary>`. If a suspended promise rejects, the error will bubble up and crash the entire React tree if uncaught.
Source Context: React concurrent rendering
Evidence: A network timeout in a lazy-loaded component resulted in a completely blank white screen for the user.
