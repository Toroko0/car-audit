# Candidate: Lifecycle Policy Purging Forensic Snapshots

Target: playbooks/technology/software/infra-and-sre/incident-response-and-dr.md
Rule: Default backup expiration rules quietly delete snapshots needed for post-incident root-cause analysis. Apply an immutable retention hold to affected volumes immediately upon declaring an active incident.
Source Context: Post-incident audit of automated storage lifecycle policies during multi-day investigations.
Evidence: Automated pruning removed primary diagnostic snapshots before timeline reconstruction was completed.
