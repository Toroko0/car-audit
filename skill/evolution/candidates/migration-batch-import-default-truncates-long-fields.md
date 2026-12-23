# Candidate: Target Importer Default Truncates Oversized Text Fields Silently

Target: playbooks/operations-and-logistics/supply-and-delivery/system-migrations-and-cutovers.md
Rule: Running bulk data migrations with lenient importer defaults can silently truncate long descriptions or notes when target column lengths are smaller than legacy fields. Enable strict schema validation during dry runs and fail any row whose field byte length exceeds target limits.
Source Context: Bulk legacy-to-target system migrations and data reconciliation runs.
Evidence: Site reliability guidance emphasizes strict automated validation and parity checks to catch silent data corruption during cutovers.
