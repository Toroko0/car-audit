# Candidate: Short Backup Retention Overwriting Pre-Corruption Snapshots

Target: playbooks/technology/software/data/migrations-and-backups.md
Rule: Setting automated backup retention to seven days causes silent logical corruption discovered two weeks later to overwrite every clean recovery point. Configure tiered retention with at least 30 days of daily immutable snapshots plus monthly archives sized beyond the worst-case detection lag.
Source Context: Production database disaster recovery retention policy audit
Evidence: Information security backup standards recommend retention horizons that exceed typical incident discovery windows with immutable copies.
