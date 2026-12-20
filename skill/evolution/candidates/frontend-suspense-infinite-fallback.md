# Candidate: Infinite Suspense Fallback
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Ensure that data fetching libraries integrated with Suspense throw promises that actually resolve or reject, and handle errors with Error Boundaries.
Source Context: Custom Suspense data fetcher
Evidence: A network timeout left the user staring at the Suspense loading skeleton permanently because the rejected promise was swallowed.
