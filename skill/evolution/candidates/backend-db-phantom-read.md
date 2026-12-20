# Candidate: Phantom Reads in Reports
Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Ensure financial reporting queries run under Repeatable Read or higher isolation to prevent phantom rows from appearing mid-query.
Source Context: Monthly financial aggregation
Evidence: The aggregate sum did not match the detailed item list because a new transaction was inserted while the report was generating.
