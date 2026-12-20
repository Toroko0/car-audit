# Candidate: Static IAM User Access Key Stale Leak
Target: playbooks/technology/software/infra-and-sre/cloud-iac-and-finops.md
Rule: Issuing long-lived static IAM user access keys for automated CI/CD pipelines instead of temporary short-lived OIDC role assumptions leads to credential leakage in logs. Fix: Decommission static IAM user keys and use GitHub Actions OIDC federated role assumption (ws-actions/configure-aws-credentials).
Source Context: setting up AWS credentials inside a GitHub Actions deployment pipeline.
Evidence: A static IAM access key is committed into a public Git repository, leading to automated cloud crypto-mining instance hijacking within 5 minutes.
