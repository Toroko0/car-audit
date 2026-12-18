# Candidate: Over-Permissive IAM Wildcard
Target: playbooks/technology/software/infra-and-sre/cloud-iac-and-finops.md
Rule: Restrict IAM roles to specific resource ARNs rather than using wildcards (*) to adhere to the principle of least privilege.
Source Context: CI/CD pipeline permissions
Evidence: A compromised deployment key was able to delete databases because it had wildcard access to all resources.
