# Candidate: Disaster Recovery Access Depends on Bastion in Failed Region
Target: playbooks/technology/software/infra-and-sre/incident-response-and-dr.md
Rule: Requiring responders to connect through a VPN or jump host located inside the primary cloud region blocks failover execution whenever that region experiences an outage. Provision independent out-of-band administrative access paths inside the secondary recovery region.
Source Context: Multi-region disaster recovery failover runbook review
Evidence: Responders cannot trigger DNS failover during a regional outage because the sole admin bastion resides in the impaired zone.
