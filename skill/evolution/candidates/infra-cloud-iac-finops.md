# Candidate: Cloud Resource Reservation Limits Enforcement
Target: playbooks/technology/software/infra-and-sre/cloud-iac-and-finops.md
Rule: Unbounded cloud infrastructure auto-scaling without budget alarms causes cost overruns; require explicit resource reservation limits.
Source Context: Terraform cloud infrastructure deployment provisioning elastic compute clusters
Evidence: Misconfigured auto-scaling rule spawned runaway cloud instances incurring unexpected costs
