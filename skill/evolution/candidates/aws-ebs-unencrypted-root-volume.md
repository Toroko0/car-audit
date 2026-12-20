# Candidate: AWS EBS Unencrypted Root Volume
Target: playbooks/technology/software/infra-and-sre/cloud-iac-and-finops.md
Rule: Explicitly enable encryption (`encrypted = true`) on all EBS block storage volumes and RDS databases defined in cloud templates to comply with data-at-rest security standards.
Source Context: AWS EC2 instance and block storage Terraform template
Evidence: A compliance audit flagged several production EC2 instances with unencrypted root EBS volumes because encryption was left at default disabled status.
