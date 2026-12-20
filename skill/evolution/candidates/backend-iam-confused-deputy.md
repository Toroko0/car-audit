# Candidate: Confused Deputy Vulnerability
Target: playbooks/technology/software/infra-and-sre/cloud-iac-and-finops.md
Rule: Use condition keys like aws:SourceArn or aws:SourceAccount in IAM trust policies to prevent cross-service confused deputy attacks.
Source Context: Cross-account IAM role assumption
Evidence: An attacker manipulated an S3 bucket in a different account to assume a privileged role intended only for internal CloudWatch logs.
