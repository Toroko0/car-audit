# Candidate: API Pagination Using Offset Breaks Under Concurrent Inserts
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Implementing deep collection pagination with SQL OFFSET and LIMIT causes skipped or duplicated items whenever new records insert ahead of the reader's current page and slows linearly as offset grows. Use stable keyset cursor pagination tied to an indexed monotonic sort tuple.
Source Context: high-volume list api endpoint pagination
Evidence: Clients paging through active feeds observe repeated rows and growing query latency during concurrent writes under offset pagination.
