# Candidate: LocalStorage JSON Parse Crash
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Always wrap `JSON.parse(localStorage.getItem(...))` in a try-catch block to prevent application crashes from corrupted or manually edited storage data.
Source Context: Client side state hydration
Evidence: The entire React app white-screened on boot because a user manually changed their local storage data to invalid JSON.
