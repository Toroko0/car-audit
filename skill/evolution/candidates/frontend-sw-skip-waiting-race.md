# Candidate: Destructive Skip Waiting
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Only trigger `skipWaiting()` in a Service Worker after explicitly prompting the user to reload, avoiding catastrophic mid-session asset mismatches.
Source Context: PWA update mechanism
Evidence: The app broke mid-checkout because the new service worker activated and started serving v2 API responses to the v1 React application.
