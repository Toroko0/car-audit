# Candidate: Transaction Auto-Commit
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Never `await` a network request or setTimeout inside an IndexedDB transaction. The browser auto-commits the transaction when the event loop is empty.
Source Context: Offline data synchronization
Evidence: The save operation threw a TransactionInactiveError because the code waited for a `fetch` response before writing to the store.
