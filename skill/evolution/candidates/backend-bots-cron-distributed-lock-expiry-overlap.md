# Candidate: Cron Job Distributed Lock Expiry Execution Overlap

Target: playbooks/technology/software/backend/bots-and-automation.md
Rule: Running scheduled cron tasks with a Redis distributed lock TTL shorter than the worst-case job duration allows secondary workers to spawn duplicate runs. Match lock TTL to max execution timeout with auto-renewal leases.
Source Context: Distributed scheduler cron task execution engine
Evidence: Cron job taking 10 minutes lost its 5-minute Redis lock, causing a second worker to process identical records.
