# Candidate: Secret Handling Missing Structured Log Redaction
Target: playbooks/technology/software/security/secrets-iam-and-supply-chain.md
Rule: Dumping raw request objects into exception trackers exposes Authorization headers, cookies, and API keys to broad support teams. Apply centralized denylist redaction before logs leave the process.
Source Context: Backend error telemetry privacy hardening
Evidence: Audit finds live bearer tokens searchable inside third-party crash reports.
