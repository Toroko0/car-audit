# Candidate: Overly Broad Resource Policy
Target: playbooks/technology/software/infra-and-sre/cloud-iac-and-finops.md
Rule: Scope serverless IAM resource policies exactly to the invoked function ARN, restricting cross-account execution.
Source Context: API Gateway resource policies
Evidence: A misconfigured resource policy allowed any AWS account to invoke the internal billing API.
