# Candidate: Orphaned Cloud Volumes
Target: playbooks/technology/software/infra-and-sre/cloud-iac-and-finops.md
Rule: Implement automated lifecycle policies or IaC deletion rules to purge unattached EBS volumes and abandoned snapshots after instance termination.
Source Context: Cloud infrastructure lifecycle
Evidence: An audit revealed $5,000/month being wasted on hundreds of unattached EBS volumes left behind by transient CI/CD runner instances.
