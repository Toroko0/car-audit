# Candidate: Abandoned Replication Slots Retain Logs Until Disk Exhaustion

Target: playbooks/technology/software/data/migrations-and-backups.md
Rule: Leaving an inactive logical replication slot open after a paused migration or failed consumer forces the primary database to retain write-ahead logs indefinitely until storage hits one hundred percent and halts writes. Monitor slot lag and drop unused slots automatically after a defined retention cap.
Source Context: Production database logical replication and continuous backup maintenance
Evidence: Unconsumed replication slots block log segment recycling regardless of checkpoint frequency and rapidly fill primary disk volumes.
