# Candidate: Cloud IAC Terraform Prevent Destroy
Target: playbooks/technology/software/infra-and-sre/cloud-iac-and-finops.md
Rule: Configure lifecycle prevent destroy rules on production databases and storage buckets.
Source Context: Terraform infrastructure resource definition
Evidence: Accidental refactor rename caused terraform apply to delete primary database.
