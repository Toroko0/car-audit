# Candidate: Missing Fetch Handler
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Ensure the Service Worker includes at least a basic "fetch" event handler, as it is a strict requirement for PWA installability on Android.
Source Context: PWA manifest and Service Worker
Evidence: The "Add to Home Screen" prompt never fired because the minimal service worker only contained an install listener.
