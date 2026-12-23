# Candidate: Shared Sandbox Fails to Reset State Between Cohorts

Target: playbooks/knowledge-and-communication/education-and-academia/workshops-and-bootcamps.md
Rule: Reusing shared cloud lab environments across consecutive workshop cohorts without automating teardown and token revocation leaves prior database records and expired credentials blocking new exercises. Provision ephemeral per-cohort workspaces and run an automated reset script immediately after each session.
Source Context: Technical training program reusing cloud sandbox environments for back-to-back intensive cohorts
Evidence: Standard authorization frameworks emphasize issuing short-lived scoped tokens and revoking expired access grants cleanly between sessions.
