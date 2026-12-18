# Candidate: Leaked Secrets in CI Cache
Target: playbooks/technology/software/infra-and-sre/ci-cd-and-deployments.md
Rule: Ensure that sensitive files generated during tests (like temporary keystores or `.env` files) are explicitly excluded from CI/CD caching mechanisms.
Source Context: CI dependency caching
Evidence: A temporary test database password was cached and inadvertently restored into subsequent builds, leaking it to all developers in the repo.
