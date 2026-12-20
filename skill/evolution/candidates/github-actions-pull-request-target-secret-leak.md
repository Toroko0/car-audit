# Candidate: GitHub Actions Pull Request Target Secret Leak
Target: playbooks/technology/software/infra-and-sre/ci-cd-and-deployments.md
Rule: Avoid checking out untrusted pull request code under the `pull_request_target` event trigger, as it grants workflow access to repository secrets and write tokens.
Source Context: CI/CD pipeline workflow configuration file
Evidence: A malicious contributor submitted a PR that hijacked the `pull_request_target` workflow checkout step to exfiltrate deployment credentials stored in repository secrets.
