# Candidate: IndexedDB Transaction Abort on Await

Target: playbooks/technology/software/frontend/web-ui-and-state.md
Rule: When performing IndexedDB operations within a transaction, do not await non-database asynchronous tasks (like fetch or setTimeout) before completing the database requests; otherwise, the microtask queue empties and the browser auto-commits or aborts the transaction before the next database operation can be enqueued.
Source Context: Frontend offline storage module
Evidence: Transactions were mysteriously aborting in the middle of a synchronization loop because an asynchronous network call was awaited before queuing the next IDB put request.
