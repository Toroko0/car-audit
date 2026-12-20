# Candidate: Cloud IAC State Lock Contention
Target: playbooks/technology/software/infra-and-sre/cloud-iac-and-finops.md
Rule: Enforce remote state backend locking to prevent concurrent applies from corrupting state files.
Source Context: Shared Terraform remote backend config
Evidence: Simultaneous applies by engineers corrupted state file and orphaned resources.
