# Candidate: Default-Disabled Feature Flag Skipping Release Smoke Tests

Target: playbooks/operations-and-logistics/workflows-and-processes/qa-and-release-checklists.md
Rule: When a new feature ships behind a disabled default flag, release smoke tests run cleanly against the old path and sign off code paths that have never executed in production. Include at least one targeted smoke check with the flag enabled for internal test accounts before approving rollout.
Source Context: Release manager completing pre-launch sign-off for a flagged billing update
Evidence: Untested gated code paths bypass normal release verification and defer failure discovery until ramp-up.
