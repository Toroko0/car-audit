# Candidate: Browser Storage Writes Exceed Quota Silently Without Fallback Handler
Target: playbooks/technology/software/frontend/browser-apis-and-storage.md
Rule: Wrap every localStorage and sessionStorage write in try-catch error handling to catch QuotaExceededError and restricted private-browsing contexts gracefully. Uncaught storage exceptions break client-side state updates for users in strict privacy modes.
Source Context: Web app persisting large draft payloads directly into browser localStorage on every keystroke
Evidence: Users in private browsing windows hit uncaught exceptions that halted form state saving; adding try-catch guards with in-memory fallback kept editing functional.
