# Candidate: Change Rollout Advancing Rings Without Soak Time
Target: playbooks/operations-and-logistics/supply-and-delivery/change-management-and-rollouts.md
Rule: Bumping staged rollouts rapidly across traffic percentages misses slow leaks, retry storms, and scheduled batch errors that need hours to surface. Enforce minimum soak windows per ring before expanding.
Source Context: Progressive release rollout policy
Evidence: Memory leak undetected during a ten-minute canary crashes the full fleet two hours later.
