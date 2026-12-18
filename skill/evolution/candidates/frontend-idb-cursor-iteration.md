# Candidate: Slow Cursor Iteration
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Use `getAll()` for bulk data retrieval in IndexedDB rather than iterating over a cursor manually, to minimize main thread blocking overhead.
Source Context: Loading large datasets from IndexedDB
Evidence: Loading 10,000 cached records using a cursor loop took 500ms, whereas `getAll()` retrieved them natively in 20ms.
