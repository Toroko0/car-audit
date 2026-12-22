# Candidate: Crisis Comms Hosted On Failing Infra
Target: playbooks/operations-and-logistics/supply-and-delivery/crisis-comms-and-bcp.md
Rule: Hosting status pages and emergency alert tooling inside the same cloud region or DNS provider as production makes customer communication go dark during regional outages; run crisis communications on an independent provider and region.
Source Context: Business continuity incident response architecture
Evidence: A primary region outage disabled the internal status dashboard, forcing teams to post manual updates from external social channels.
