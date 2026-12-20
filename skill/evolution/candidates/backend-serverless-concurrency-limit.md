# Candidate: Account Concurrency Exhaustion
Target: playbooks/technology/software/infra-and-sre/cloud-iac-and-finops.md
Rule: Set reserved concurrency on highly-scaled serverless functions to prevent them from consuming the entire regional account limit and starving other services.
Source Context: Event-driven serverless architecture
Evidence: A runaway SQS queue triggered 5,000 lambda instances, preventing the critical login function from executing.
