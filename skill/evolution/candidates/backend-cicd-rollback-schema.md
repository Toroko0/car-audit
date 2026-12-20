# Candidate: Non-Backward Compatible Schema
Target: playbooks/technology/software/infra-and-sre/ci-cd-and-deployments.md
Rule: Separate schema additions from code deployments and defer column drops to subsequent releases to enable safe rollbacks.
Source Context: Application deployment with DB migration
Evidence: Rolling back a bad deployment failed because the new code had already dropped a required column.
