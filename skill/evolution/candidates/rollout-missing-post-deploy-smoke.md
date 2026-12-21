# Candidate: Silent Rollout Without Post-Change Verification
Target: playbooks/operations-and-logistics/supply-and-delivery/change-management-and-rollouts.md
Rule: When change tickets close immediately after deployment without running one live smoke check, silent config errors linger until users complain; require a timed post-rollout health check before marking changes complete.
Source Context: Production routing change passing deploy logs while failing silently for one regional queue
Evidence: Adding a mandatory five-minute smoke test caught configuration drift before ticket closure.