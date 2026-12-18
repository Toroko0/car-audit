# Candidate: Availability Zone Skew
Target: playbooks/technology/software/infra-and-sre/containers-and-k8s.md
Rule: Use Pod Topology Spread Constraints to force Kubernetes to distribute pods evenly across availability zones to survive regional outages.
Source Context: Deployment scheduling configuration
Evidence: An AZ went down and took out 100% of the payment pods because the scheduler had packed them all onto nodes in that single zone.
