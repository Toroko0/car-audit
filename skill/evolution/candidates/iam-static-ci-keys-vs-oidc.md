# Candidate: Long-Lived Shared Deploy Keys Bypass Individual Audit Attribution
Target: playbooks/technology/software/security/secrets-iam-and-supply-chain.md
Rule: Replace static shared cloud access keys in deployment pipelines with short-lived federated OIDC tokens scoped to the minimum required role. Shared long-lived credentials complicate rotation and obscure which job or branch executed sensitive actions.
Source Context: Automated deployment pipeline storing static IAM secret keys inside repository variables
Evidence: Credential hygiene review flagged expired-rotation static keys shared across environments; migrating to short-lived OIDC federation removed stored secrets and tightened role scoping.
