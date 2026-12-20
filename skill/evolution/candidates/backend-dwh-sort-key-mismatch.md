# Candidate: Ineffective Sort Keys
Target: playbooks/technology/software/data/data-pipelines-and-etl.md
Rule: Align the physical sort keys (or cluster keys) of data warehouse tables with the most frequently used WHERE clause filters to enable aggressive data skipping.
Source Context: Data warehouse table design
Evidence: Filtering by `tenant_id` triggered a full table scan because the table was physically sorted by `created_at` timestamp.
