# Candidate: Object Ownership Override
Target: playbooks/technology/software/infra-and-sre/cloud-iac-and-finops.md
Rule: Enable "Bucket owner enforced" in S3 Object Ownership settings to disable legacy ACLs and prevent cross-account uploaders from retaining object control.
Source Context: Cross-account data ingestion
Evidence: A partner uploaded files to the company bucket, but the company could not read or delete them because the partner retained ACL ownership.
