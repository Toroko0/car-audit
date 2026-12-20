# Candidate: Upstream Schema Drift
Target: playbooks/technology/software/data/data-pipelines-and-etl.md
Rule: Implement strict schema validation (e.g., JSON Schema) at the ingress boundary to detect and quarantine malformed payloads.
Source Context: Third-party webhook ingestion
Evidence: The external provider silently renamed a key from user_id to userId, causing a million records to drop.
