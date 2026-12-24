# Candidate: Ending release sign-off before checking error-budget burn rate at peak traffic

Target: playbooks/operations-and-logistics/workflows-and-processes/qa-and-release-checklists.md
Rule: Signing off a rollout immediately after low-traffic deployment hides slow latency cliffs and quota exhaustion that appear only during daily peak volume. Require an explicit post-release watch window covering peak load with numeric error-rate and latency rollback thresholds.
Source Context: Operational release checklist for a high-throughput service update
Evidence: Reliability engineering practice defines numeric service-level objectives and burn-rate thresholds for rollouts.
