# Candidate: Authorizer Cache Poisoning
Target: playbooks/technology/software/infra-and-sre/cloud-iac-and-finops.md
Rule: Include all relevant headers (like Authorization) in the Serverless API Gateway authorizer cache key to prevent cross-user token leakage.
Source Context: Custom Lambda Authorizer
Evidence: User B received User A permissions because the authorizer cached the policy document based solely on the requested URL.
