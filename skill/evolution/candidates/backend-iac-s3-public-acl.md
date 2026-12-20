# Candidate: Accidental Public Bucket ACL
Target: playbooks/technology/software/infra-and-sre/cloud-iac-and-finops.md
Rule: Enforce Block Public Access at the account level and explicitly disable public ACLs in Infrastructure as Code definitions.
Source Context: Cloud storage bucket provisioning
Evidence: A typo in the Terraform configuration exposed private customer backups to the public internet.
