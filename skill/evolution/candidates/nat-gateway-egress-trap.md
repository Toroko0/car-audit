# Candidate: NAT Gateway Egress Trap
Target: playbooks/technology/software/infra-and-sre/cloud-iac-and-finops.md
Rule: Routing massive internal VPC data transfers (like daily S3 backups) through a public NAT Gateway incurs exorbitant data processing fees per GB. Fix: Provision VPC Endpoints (PrivateLink) to keep internal cloud traffic entirely on the private backbone, bypassing NAT gateways.
Source Context: configuring an automated database backup routine to an S3 bucket.
Evidence: The monthly AWS bill spikes by ,000 entirely due to NAT Gateway Data Processing charges from internal traffic.
