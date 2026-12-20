# Candidate: IndexedDB Async Await Transaction Auto-Commit Abort Error

Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Awaiting microtasks or network fetches inside active IndexedDB transaction blocks causes the browser to auto-commit and abort the transaction. Complete all async network fetches before opening IndexedDB transactions.
Source Context: Client-side offline database storage manager
Evidence: Awaiting fetch inside IndexedDB readwrite transaction threw TransactionInactiveError on subsequent db operation.
