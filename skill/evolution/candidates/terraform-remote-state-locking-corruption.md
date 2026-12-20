# Candidate: Terraform Remote State Locking Corruption
Target: playbooks/technology/software/infra-and-sre/cloud-iac-and-finops.md
Rule: Enforce remote state backend locking (such as DynamoDB lock tables) on all shared infrastructure-as-code workspaces to prevent concurrent applies from corrupting state files.
Source Context: Shared Terraform remote backend configuration
Evidence: Two engineers executed `terraform apply` simultaneously without backend locking, resulting in state file corruption and orphaned cloud infrastructure instances.
