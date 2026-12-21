# Candidate: Release QA Checklist Missing Production Config Parity
Target: playbooks/operations-and-logistics/workflows-and-processes/qa-and-release-checklists.md
Rule: Testing releases only in staging environments with stubbed third-party callbacks hides timeout, CORS, and quota errors until production launch. Validate critical flows against production-like config flags before sign-off.
Source Context: Pre-release operational QA sign-off
Evidence: Checkout webhook succeeds in staging but returns 403 in production due to missing allowlist entry.
