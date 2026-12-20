# Candidate: VPC ENI Cold Start
Target: playbooks/technology/software/infra-and-sre/cloud-iac-and-finops.md
Rule: Avoid placing serverless functions inside a VPC unless strictly necessary for accessing private resources, as VPC ENI initialization drastically inflates cold start times.
Source Context: Serverless function network config
Evidence: Users experienced 10-second timeouts on the first request of the day because the serverless function had to attach to a private subnet.
