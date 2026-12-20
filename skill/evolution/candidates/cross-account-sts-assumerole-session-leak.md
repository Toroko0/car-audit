# Candidate: Cross Account STS AssumeRole Session Leak
Target: playbooks/technology/software/infra-and-sre/cloud-iac-and-finops.md
Rule: Generating temporary STS AssumeRole credentials without configuring strict session duration limits allows compromised tokens to linger and be re-used by attackers. Fix: Enforce a maximum 1-hour session duration (DurationSeconds=3600) and require external ID checks on all cross-account AssumeRole trusts.
Source Context: configuring cross-account IAM role assumption between production and analytics AWS accounts.
Evidence: Exfiltrated AssumeRole credentials remain active for 12 hours, allowing an unauthorized third party to drain S3 bucket contents unnoticed.
