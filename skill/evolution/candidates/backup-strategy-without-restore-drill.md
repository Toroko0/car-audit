# Candidate: Backup Strategy Without Restore Drill
Target: playbooks/health-and-lifestyle/personal-ops/digital-declutter-and-backups.md
Rule: Assuming automated cloud backups are usable solely from green sync icons hides corrupt archives and expired decryption keys. Run a periodic test restore of sample files to a clean folder.
Source Context: Personal workstation backup verification
Evidence: Disk failure reveals backed-up database files cannot be decrypted without a lost local key.
