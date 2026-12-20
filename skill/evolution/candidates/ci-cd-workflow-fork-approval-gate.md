# Candidate: CI-CD Workflow Fork Approval Gate
Target: playbooks/technology/software/infra-and-sre/ci-cd-and-deployments.md
Rule: Require manual workflow approval for pull requests originating from forks to prevent secret exfiltration.
Source Context: CI pipeline trigger security configuration
Evidence: Malicious fork PR executed workflow steps that leaked AWS deployment credentials.
