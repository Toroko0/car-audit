# Candidate: Top-Level React Error Boundary Unhandled Panel Crash

Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Wrapping an entire web application shell in a single top-level React Error Boundary turns minor widget rendering exceptions into full white-screen outages. Wrap individual feature widgets in granular Error Boundaries.
Source Context: React application shell error boundary wrapper
Evidence: Unhandled error in sidebar widget crashed the main content view, rendering a full-page error boundary screen.
