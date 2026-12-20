# Candidate: KMS Throttling on S3
Target: playbooks/technology/software/infra-and-sre/cloud-iac-and-finops.md
Rule: Use Bucket Keys when enabling KMS encryption on S3 to reduce cryptographic API calls and prevent KMS rate limit throttling.
Source Context: High-throughput encrypted bucket
Evidence: A bulk data export job failed repeatedly because fetching millions of objects exhausted the AWS KMS API quota.
