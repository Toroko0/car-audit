# Candidate: Serverless Cold Start Timeout
Target: playbooks/technology/software/infra-and-sre/cloud-iac-and-finops.md
Rule: Use Provisioned Concurrency or keep-warm pings for latency-sensitive serverless functions that connect to relational databases.
Source Context: Serverless API endpoint
Evidence: The first user of the day consistently experienced a 504 Timeout because the VPC ENI initialization took 10 seconds.
