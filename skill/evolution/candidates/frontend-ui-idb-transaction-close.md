# Candidate: IndexedDB Auto-Closing Transactions
Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: Do not await asynchronous network calls inside an active IndexedDB transaction, as the browser will auto-close the transaction when the microtask queue empties.
Source Context: Offline syncing logic
Evidence: The database write failed with a TransactionInactiveError because the code waited for a fetch() response before calling store.put().
