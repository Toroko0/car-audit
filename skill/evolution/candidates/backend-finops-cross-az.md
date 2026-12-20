# Candidate: Cross-AZ Data Transfer
Target: playbooks/technology/software/infra-and-sre/cloud-iac-and-finops.md
Rule: Align highly chatty microservices (like web nodes and their caching layer) in the same Availability Zone where possible to mitigate cross-AZ data transfer costs.
Source Context: Multi-AZ microservice deployment
Evidence: The company was charged heavily for cross-AZ traffic because the Redis cluster and the web fleet were communicating randomly across three zones.
