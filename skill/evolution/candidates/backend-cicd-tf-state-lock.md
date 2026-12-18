# Candidate: Missing IaC State Lock
Target: playbooks/technology/software/infra-and-sre/cloud-iac-and-finops.md
Rule: Configure robust remote state locking (e.g., DynamoDB for Terraform) to prevent CI/CD pipelines from corrupting infrastructure state during concurrent runs.
Source Context: Terraform deployment action
Evidence: Two branches triggered terraform apply simultaneously, corrupting the S3 state file and requiring a manual state rebuild.
