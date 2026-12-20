# Candidate: Flaky E2E Blocking Deploys
Target: playbooks/technology/software/infra-and-sre/ci-cd-and-deployments.md
Rule: Isolate flaky or non-deterministic end-to-end tests into a separate non-blocking pipeline to prevent continuous deployment gridlock.
Source Context: Continuous deployment pipeline
Evidence: An urgent hotfix was delayed by 2 hours because a third-party sandbox environment kept failing the E2E suite.
