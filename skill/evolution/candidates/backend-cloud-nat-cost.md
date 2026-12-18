# Candidate: NAT Gateway Cost Explosion
Target: playbooks/technology/software/infra-and-sre/cloud-iac-and-finops.md
Rule: Route traffic to managed cloud services (like S3 or DynamoDB) through VPC Endpoints instead of NAT Gateways to avoid exorbitant data processing fees.
Source Context: VPC network routing
Evidence: A heavy data extraction job generated a $12,000 NAT Gateway bill in three days by downloading terabytes of internal S3 data.
