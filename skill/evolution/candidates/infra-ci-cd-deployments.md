# Candidate: Pipeline Timeout Deadlines Enforcement
Target: playbooks/technology/software/infra-and-sre/ci-cd-and-deployments.md
Rule: Unbounded pipeline job timeouts permit hung deployments to block runner queues; configure explicit maximum execution deadlines.
Source Context: CI/CD deployment runner executing unmonitored external network migration steps
Evidence: Hanging deployment task blocked runner queue indefinitely until manual intervention
