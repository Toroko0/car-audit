# Candidate: DNS TTL Migration Outage
Target: playbooks/technology/software/data/migrations-and-backups.md
Rule: Executing a live DNS cutover to a new cloud provider without lowering the Time-To-Live (TTL) record days in advance causes rolling outages due to ISP cache delays. Fix: Drop the TTL to 60 seconds at least 48 hours prior to the migration, perform the cutover, and then raise the TTL back to standard length.
Source Context: migrating the primary production application from AWS to Azure.
Evidence: Half of the user base is routed to the decommissioned AWS server for up to 24 hours while their local ISPs slowly expire the old DNS records.
