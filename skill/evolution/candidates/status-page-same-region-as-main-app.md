# Candidate: Crisis Status Page Hosted Inside Primary Cloud Region
Target: playbooks/operations-and-logistics/supply-and-delivery/crisis-comms-and-bcp.md
Rule: Hosting public incident status pages on the exact same cloud cluster and DNS provider as production hides outage notices right when customers check most. Host status pages on an independent external provider.
Source Context: Incident crisis communications architecture
Evidence: Regional cloud outage takes both the application and its outage status page offline together.
