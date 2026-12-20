# Candidate: AWS IAM S3 Wildcard Principal Leak
Target: playbooks/technology/software/security/secrets-iam-and-supply-chain.md
Rule: Never configure S3 bucket policies with wildcard principals (`"Principal": "*"`) unless accompanied by explicit condition statements restricting access to authorized accounts.
Source Context: AWS S3 cloud storage bucket policy configuration
Evidence: An overly permissive S3 bucket policy exposed internal enterprise backup archives to the public internet because a wildcard principal was used without an organization condition key.
