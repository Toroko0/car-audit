# Candidate: Encrypted Backup Drill Omits External Key Recovery Test
Target: playbooks/technology/software/data/migrations-and-backups.md
Rule: Verifying encrypted database backups inside the same account or KMS context masks missing disaster-recovery key access that leaves archives permanently unreadable after a full account compromise. Rehearse restore drills in an isolated clean account using escrowed decryption keys.
Source Context: Disaster recovery backup restoration verification drill
Evidence: Automated snapshot checks pass green while clean-room recovery fails because the decryption KMS key resides inside the lost account.
