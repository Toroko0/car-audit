# Candidate: Hard Reload Bypass
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Ensure backend APIs and UI states handle scenarios where users Shift-Reload (hard refresh), which completely bypasses the Service Worker cache.
Source Context: Offline-first PWA architecture
Evidence: The app white-screened when the user hard-refreshed because the code strictly assumed the Service Worker would intercept and mock the API call.
