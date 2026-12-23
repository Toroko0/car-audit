# Candidate: Project Launch Milestone Month-End Offset Arithmetic Drift

Target: playbooks/operations-and-logistics/supply-and-delivery/project-launches-and-milestones.md
Rule: Scheduling release milestones by adding calendar months from January 31 causes automated date tools to clamp to February 28 and silently shift downstream gates. Express milestone buffers in explicit elapsed business or calendar days anchored to the target launch date.
Source Context: Quarterly release tracker computing readiness checkpoints backward using month offsets across a short calendar month.
Evidence: Fixed-day duration offsets eliminate inconsistent clamping behavior across variable-length calendar months and leap years.
