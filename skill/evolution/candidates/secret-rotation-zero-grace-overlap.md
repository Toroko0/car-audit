# Candidate: Zero-Grace Secret Rotation Dropping Live Requests
Target: playbooks/technology/software/security/secrets-iam-and-supply-chain.md
Rule: When rotating credentials by deleting the old key instantly, in-flight workers still holding cached configs fail abruptly; support overlapping dual-active keys during a brief propagation window before revoking the old secret.
Source Context: Service credential rotation causing a ten-minute authentication outage across background jobs
Evidence: Adopting a dual-key overlap phase enabled zero-downtime automated secret rotations.