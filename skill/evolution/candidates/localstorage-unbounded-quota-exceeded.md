# Candidate: LocalStorage Unbounded Quota Exceeded
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Avoid persisting large or unbounded application state trees directly into browser `localStorage` without size limits or TTL pruning, as exceeding the 5MB storage quota throws unhandled `QuotaExceededError` exceptions.
Source Context: Frontend state persistence middleware syncing store to storage
Evidence: The web application crashed on startup with a `QuotaExceededError` exception because chat message history accumulated past 6MB in `localStorage`.
