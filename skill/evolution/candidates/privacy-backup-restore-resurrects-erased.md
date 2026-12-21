# Candidate: Backup Archives Exempted From Deletion Requests
Target: playbooks/business-and-finance/legal-and-risk/privacy-and-data-retention.md
Rule: When user erasure deletes only live rows, restoring an older snapshot silently brings deleted personal data back online; maintain a separate deletion log and replay it automatically after any archive restore.
Source Context: Disaster-recovery tabletop exercise evaluating GDPR right-to-erasure compliance post-restore
Evidence: Adding a post-restore suppression replay prevented erased customer emails from reappearing in staging.