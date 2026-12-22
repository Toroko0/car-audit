# Candidate: QA Checklists Executed Only on Dev Machines Miss Staging Env Differences
Target: playbooks/operations-and-logistics/workflows-and-processes/qa-and-release-checklists.md
Rule: Approving releases solely off local laptop sanity checks misses strict firewall rules, HTTPS cookies, minified bundle bugs, and missing environment variables present only in production-like setups. Run final pre-release smoke tests against an isolated staging environment mirroring production flags and TLS.
Source Context: software QA release pipelines
Evidence: Staging smoke runs routinely catch missing production env keys and CORS mismatches missed during local testing.
