# Candidate: Release Checklist Skips Staging Feature-Flag Parity Verification
Target: playbooks/operations-and-logistics/workflows-and-processes/qa-and-release-checklists.md
Rule: Signing off QA in staging environments whose active feature flags differ from production lets disabled code paths ship untested or break live callers immediately upon rollout. Export and diff active flag configurations between staging and production before releasing.
Source Context: Pre-release QA sign-off and production promotion checklist
Evidence: A payment workflow passes every staging regression test while failing live because a legacy flag remained enabled only in production.
