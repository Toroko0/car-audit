# Candidate: Provisioned Concurrency Spillover
Target: playbooks/technology/software/infra-and-sre/cloud-iac-and-finops.md
Rule: Handle spillover latency gracefully when request bursts exceed Provisioned Concurrency, as the excess requests will suffer standard cold starts.
Source Context: High-traffic serverless API
Evidence: A marketing push sent 5,000 concurrent users to the API, blowing past the 1,000 provisioned instances and causing 4,000 users to hit cold start walls.
