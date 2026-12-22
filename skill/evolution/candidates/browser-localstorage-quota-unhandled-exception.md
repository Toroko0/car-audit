# Candidate: Browser LocalStorage Quota Unhandled Exception
Target: playbooks/technology/software/frontend/browser-apis-and-storage.md
Rule: Calling localStorage setItem without catching QuotaExceededError crashes client apps in private browsing modes or when cached payloads fill browser origin limits; wrap storage writes in try-catch with graceful in-memory fallback.
Source Context: Client-side browser state persistence helper
Evidence: Users with nearly full origin quotas saw blank screens when preference writes threw uncaught storage exceptions during boot.
