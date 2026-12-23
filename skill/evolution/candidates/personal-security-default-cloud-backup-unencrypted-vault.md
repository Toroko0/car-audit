# Candidate: Default device cloud backups syncing plaintext recovery codes automatically

Target: playbooks/health-and-lifestyle/personal-ops/personal-security-and-password-hygiene.md
Rule: Leaving automated OS cloud backup enabled with default settings can copy screenshots of two-factor recovery codes, seed phrases, or exported password CSVs into unencrypted cloud folders. Exclude sensitive folders from auto-sync and delete temporary credential exports immediately after import.
Source Context: Personal device security review auditing automated photo and document cloud backups
Evidence: Privacy and security guidance recommends minimizing unintended replication of sensitive authentication secrets across third-party storage.
