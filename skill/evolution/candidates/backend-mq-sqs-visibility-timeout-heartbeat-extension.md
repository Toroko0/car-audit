# Candidate: SQS Visibility Timeout Processing Race
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Processing queue messages longer than the visibility timeout causes duplicate consumer execution -> Extend message visibility timeout dynamically or heartbeat during long running operations.
Source Context: Distributed queue consumer processing background jobs from Amazon SQS
Evidence: SQS makes message visible to other consumers while primary consumer is still executing, causing duplicate execution
