# Candidate: LocalStorage Quota Crash
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Wrap localStorage.setItem in try-catch blocks to gracefully handle Safari private mode or disk quota limits.
Source Context: Client-side caching logic
Evidence: The app completely crashed in iOS Safari Private mode because localStorage threw a QuotaExceededError.
