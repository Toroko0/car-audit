# Candidate: Tiny Canary Percentages Mask Rare Endpoint Error Spikes

Target: playbooks/operations-and-logistics/workflows-and-processes/qa-and-release-checklists.md
Rule: Running a one-percent canary release on low-traffic services yields too few requests per endpoint to trigger statistical error alarms before full rollout. Hold canary stages until a minimum absolute sample of requests completes across critical routes or run synthetic smoke probes.
Source Context: Production release verification and progressive canary rollout governance
Evidence: Low-volume routes can process zero requests during a short fifteen-minute canary window even while experiencing complete failure.
