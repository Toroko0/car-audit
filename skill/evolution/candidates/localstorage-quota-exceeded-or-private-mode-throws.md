# Candidate: Uncaught localStorage Access Crashes Restricted Webviews
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Calling `localStorage.setItem()` without a `try/catch` throws `QuotaExceededError` or `SecurityError` in restricted embedded webviews and crashes the UI; wrap storage access in a safe fallback helper.
Source Context: Client-side state persistence
Evidence: Sandboxed iframes and storage-full browsers throw synchronous exceptions on `localStorage` access.
