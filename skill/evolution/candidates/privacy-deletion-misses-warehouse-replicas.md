# Candidate: Privacy Deletion Workflow Leaves Orphaned Records in Analytical Warehouses
Target: playbooks/business-and-finance/legal-and-risk/privacy-and-data-retention.md
Rule: Executing user data-deletion requests only against the primary transactional database leaves copied personal identifiers inside data warehouses, backups, and search indexes beyond stated retention windows. Maintain a complete data-store inventory and trigger deletion cascades across every downstream replica.
Source Context: Operational privacy deletion request workflow and audit readiness review
Evidence: Post-deletion spot checks still surface deleted customer emails inside analytics exports and full-text search indices.
