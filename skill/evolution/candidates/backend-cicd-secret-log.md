# Candidate: CI/CD Log Secret Leak
Target: playbooks/technology/software/infra-and-sre/ci-cd-and-deployments.md
Rule: Mask sensitive environment variables in CI/CD pipeline outputs and avoid printing raw configuration objects.
Source Context: Deployment pipeline
Evidence: A developer debugged a failure by printing the config struct, leaking the production DB password.
