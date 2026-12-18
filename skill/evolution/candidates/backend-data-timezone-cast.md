# Candidate: Implicit Timezone Truncation
Target: playbooks/technology/software/data/data-pipelines-and-etl.md
Rule: Use explicit timezone-aware timestamp types in database schemas to prevent implicit and destructive local time conversions.
Source Context: Analytics event ingestion
Evidence: Migrating the database server to a different region shifted all historical event timestamps by 4 hours.
