# Candidate: Thundering Registration
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Introduce random jitter when services register with the discovery server upon startup to prevent DDoS-ing the registry during massive cluster reboots.
Source Context: Central service registry
Evidence: A full cluster restart caused 5,000 pods to hit the registry server at the exact same millisecond, crashing it.
