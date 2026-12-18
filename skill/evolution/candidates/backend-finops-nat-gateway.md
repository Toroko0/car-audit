# Candidate: Massive NAT Gateway Costs
Target: playbooks/technology/software/infra-and-sre/cloud-iac-and-finops.md
Rule: Use VPC Endpoints (PrivateLink) for high-bandwidth traffic between private subnets and managed cloud services (like S3/DynamoDB) to bypass expensive NAT Gateway data processing fees.
Source Context: Cloud network architecture
Evidence: The monthly AWS bill spiked by $10,000 purely from NAT Gateway data transfer fees caused by heavy internal S3 backups.
