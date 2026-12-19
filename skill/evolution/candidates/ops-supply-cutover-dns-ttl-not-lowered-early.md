# Candidate: Cutover Failing to Lower DNS TTL 48 Hours Ahead
Target: playbooks/operations-and-logistics/supply-and-delivery/system-migrations-and-cutovers.md
Rule: Leaving DNS record TTLs at 24 hours until the moment of a platform cutover forces cached resolvers to route traffic to the old environment for a full day. Lower DNS TTLs to 60 seconds at least 48 hours before cutover.
Source Context: Production system migration cutovers
Evidence: Legacy servers continue receiving write traffic hours after cutover when high TTL records remain cached
