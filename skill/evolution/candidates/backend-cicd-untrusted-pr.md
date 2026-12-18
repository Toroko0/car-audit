# Candidate: Untrusted PR Workflow Execution
Target: playbooks/technology/software/infra-and-sre/ci-cd-and-deployments.md
Rule: Require manual approval for CI workflows originating from public forks to prevent malicious code execution in privileged environments.
Source Context: Open source repository CI
Evidence: An attacker submitted a PR that echoed CI environment variables to an external server during the automated build phase.
