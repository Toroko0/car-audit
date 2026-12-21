# Candidate: Backup Schedule Never Tested for Full Restore
Target: playbooks/technology/software/data/migrations-and-backups.md
Rule: When trusting daily database snapshots solely because upload jobs exit green, corrupt dumps or missing decryption keys stay hidden until outage recovery; run an automated monthly restore into an isolated scratch instance.
Source Context: Recovery drill discovering an outdated schema dump script missing newly added tables
Evidence: Automated monthly test restores verified integrity and caught missing tables ahead of any incident.