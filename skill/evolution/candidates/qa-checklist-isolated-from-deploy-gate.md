# Candidate: Release Checklists Relying on Passive Memory Drift Over Time
Target: playbooks/operations-and-logistics/workflows-and-processes/qa-and-release-checklists.md
Rule: Embed critical pre-release verification items directly into pull-request templates or automated CI gates rather than static wiki pages. Separate documents go stale silently as teams forget to open them under launch pressure.
Source Context: Operations team maintaining release rollback checks inside a standalone wiki document
Evidence: Three consecutive launches skipped a manual cache-warm step listed on the wiki; migrating essential checks into automated deployment gates eliminated skipped release steps.
