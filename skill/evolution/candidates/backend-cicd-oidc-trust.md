# Candidate: Broad OIDC Trust Policy
Target: playbooks/technology/software/infra-and-sre/ci-cd-and-deployments.md
Rule: Strictly scope Cloud OIDC trust relationships for CI/CD providers to specific repositories and branch refs (e.g., `repo:my-org/my-repo:ref:refs/heads/main`).
Source Context: Cloud provider OIDC integration
Evidence: A compromised developer account in a different repository assumed the production deployment role because the trust policy only checked the GitHub organization.
