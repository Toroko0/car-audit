# Candidate: Cursor Pagination Unstable Sort Tiebreak Skip
Target: playbooks/technology/software/backend/api-caching-and-pagination.md
Rule: Paginating records ordered only by a non-unique created_at timestamp skips or duplicates rows whenever multiple records share identical timestamps across page boundaries; append a unique primary-key tiebreaker to every sort clause and cursor.
Source Context: High-volume list endpoint cursor pagination
Evidence: Batch sync jobs silently missed records sharing identical millisecond timestamps during peak ingestion bursts.
