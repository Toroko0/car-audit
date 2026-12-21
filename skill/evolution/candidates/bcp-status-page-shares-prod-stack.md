# Candidate: Crisis Status Page Hosted Inside Failing Stack
Target: playbooks/operations-and-logistics/supply-and-delivery/crisis-comms-and-bcp.md
Rule: When external status pages depend on the same database, login provider, or hosting region as the core product, major outages silence customer updates too; host status communications on an independent provider with separate DNS.
Source Context: Regional cloud incident knocking both the primary web app and its self-hosted status page offline
Evidence: Migrating status updates to an external hosted service kept customer notices live during outages.