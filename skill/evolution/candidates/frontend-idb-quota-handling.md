# Candidate: Unhandled Quota Error
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Wrap IndexedDB write operations in a try-catch and handle `QuotaExceededError` gracefully by falling back or prompting the user to clear space.
Source Context: Image caching layer
Evidence: The web app crashed on a cheap Android phone because the disk was full and the unhandled IndexedDB error bubbled up to the window.
