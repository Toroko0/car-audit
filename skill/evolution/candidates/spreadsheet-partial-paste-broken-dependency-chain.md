# Candidate: Partial Paste-Values Breaking Rollback Dependency Chains

Target: playbooks/technology/software/data/spreadsheets-and-models.md
Rule: Pasting static values over one intermediate tab during a late edit severs downstream recalculation links while leaving upstream inputs editable, causing silent divergence with no clean rollback path. Snapshot the full workbook before freezing values and document every hardcoded break point in a versioned change log.
Source Context: Multi-tab financial forecasting workbook updated under monthly close deadline with shared editor access.
Evidence: RFC 4180 documents that flat serialized data exports strip dynamic relationships and require explicit versioning to preserve integrity.
