# Candidate: Lock Escalation Timeout
Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Batch massive UPDATE or DELETE statements into smaller chunks to prevent row locks from escalating into a full table lock.
Source Context: Data retention cleanup script
Evidence: Deleting 10 million rows escalated to a table lock, bringing down the production application for 2 minutes.
