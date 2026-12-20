# Candidate: Accidental Deletion via Versioning
Target: playbooks/technology/software/infra-and-sre/cloud-iac-and-finops.md
Rule: Combine S3 Object Versioning with MFA Delete or strict IAM policies to protect critical data backups against compromised credentials.
Source Context: Database backup storage
Evidence: A compromised service account deleted all production backups, and because versioning was off, the data was permanently destroyed.
