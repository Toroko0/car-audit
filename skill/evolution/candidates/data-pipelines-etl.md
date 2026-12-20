# Candidate: ETL Schema Contract Validation
Target: playbooks/technology/software/data/data-pipelines-and-etl.md
Rule: ETL data pipeline schema drift without validation halts downstream analytics; enforce strict schema contract validation at ingestion.
Source Context: data warehouse ingestion pipeline processing external third-party partner payloads
Evidence: Upstream column type alteration caused downstream analytics warehouse ingestion task crashes
