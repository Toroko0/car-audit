# Candidate: Terraform Prevent Destroy Production DB
Target: playbooks/technology/software/infra-and-sre/cloud-iac-and-finops.md
Rule: Always configure `lifecycle { prevent_destroy = true }` on production stateful cloud infrastructure such as databases and storage buckets to prevent accidental deletion during refactoring.
Source Context: Terraform infrastructure-as-code resource definition
Evidence: An accidental refactor rename in Terraform caused `terraform apply` to destroy and recreate the primary production PostgreSQL database cluster, causing 4 hours of customer downtime.
