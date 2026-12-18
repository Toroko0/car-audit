# Candidate: Long Transaction Blocking Migrations
Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Avoid wrapping slow external API calls inside database transactions to prevent locking rows indefinitely.
Source Context: Payment processing workflow
Evidence: A third-party API timeout held an active transaction for 30 seconds, blocking other writers.
