# Candidate: Incident DR Backup Job Missing Dead-Man Switch Alert
Target: playbooks/technology/software/infra-and-sre/incident-response-and-dr.md
Rule: Relying only on failure-event alerts leaves silent scheduler crashes or stopped backup daemons invisible indefinitely because no failure fires. Pair backup jobs with a heartbeat dead-man switch checking recent success timestamps.
Source Context: Disaster recovery backup monitoring setup
Evidence: Outage recovery discovers nightly backups stopped running weeks earlier when a cron host rebooted.
