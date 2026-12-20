# Candidate: LocalStorage QuotaExceededError Unhandled Write Crash

Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Storing large data payloads or offline drafts in localStorage without wrapping setItem calls in try-catch blocks causes QuotaExceededError crashes. Catch storage quota exceptions and purge old cached entries.
Source Context: Client-side local storage cache and offline draft manager
Evidence: Saving large offline draft crashed application with unhandled QuotaExceededError exception.
