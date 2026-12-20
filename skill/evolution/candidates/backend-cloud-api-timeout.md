# Candidate: API Gateway Hard Timeout
Target: playbooks/technology/software/infra-and-sre/cloud-iac-and-finops.md
Rule: Decouple long-running operations using asynchronous queues or webhooks instead of waiting synchronously against hard API Gateway timeouts.
Source Context: Serverless document generation endpoint
Evidence: Generating a large PDF took 35 seconds, resulting in a 504 error because the API Gateway hard limit was 29 seconds.
