# Candidate: Rollout Feature Flags Lacking Instant Kill-Switch Owner
Target: playbooks/operations-and-logistics/supply-and-delivery/change-management-and-rollouts.md
Rule: Deploying staged operational rollouts behind configuration flags without naming who can flip the kill switch and what error threshold triggers rollback leaves responders hesitating during incidents. Assign one release commander, document the rollback threshold upfront, and test flag reversal before ramping traffic.
Source Context: progressive rollout governance
Evidence: Incident recovery stretches longer whenever on-call teams lack pre-authorized authority to disable failing rollout flags.
