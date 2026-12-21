# Candidate: Automated Backups Fail Restore Without Escrowed Encryption Key
Target: playbooks/technology/software/data/migrations-and-backups.md
Rule: Store database backup decryption keys in an independent recovery vault separate from the primary cluster and run periodic isolated restore drills. Backups encrypted only with a cluster-resident key become permanently unreadable if the entire environment is lost.
Source Context: Production database backup pipeline encrypting nightly snapshots using host-local KMS credentials
Evidence: A simulated full-region rebuild failed to decrypt archived snapshots because the sole decryption key lived inside the terminated cluster; escrowing keys separately and testing restores quarterly eliminated the single point of failure.
