# Candidate: CI Pipeline Echoing Secret Env on Debug Failure
Target: playbooks/technology/software/infra-and-sre/ci-cd-and-deployments.md
Rule: Running deploy steps with shell trace flags such as set -x expands secret variables straight into CI output logs where masking can miss transformed strings. Disable verbose tracing around credential-handling commands.
Source Context: CI-CD deployment pipeline security hardening
Evidence: Debug workflow prints an encoded API token inside failed curl step trace logs.
