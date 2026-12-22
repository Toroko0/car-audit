# Candidate: Deployment Rollbacks Missing Backward-Compatible Migrations Crash Old Pods
Target: playbooks/technology/software/infra-and-sre/ci-cd-and-deployments.md
Rule: Dropping or renaming a database column in the exact same release as the application code using it prevents safe instant rollback if bugs force reverting to the previous container image. Apply expand-and-contract schema phases keeping old columns readable across at least one full release cycle.
Source Context: zero-downtime deployment pipelines
Evidence: Reverting a faulty container deploy failed instantly because the paired destructive migration had already dropped a required legacy column.
