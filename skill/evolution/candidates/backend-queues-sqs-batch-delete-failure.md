# Candidate: AWS SQS Batch Delete Partial Failure Message Re-Processing

Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Ignoring Failed entry responses from AWS SQS DeleteMessageBatch calls leaves un-deleted messages in the queue to be re-processed by other consumers. Check DeleteMessageBatchResult.Failed array and retry failed batch deletions.
Source Context: AWS SQS batch consumer message deletion pipeline
Evidence: Network glitch during SQS batch delete left 3 processed messages in queue, causing duplicate processing 30s later.
