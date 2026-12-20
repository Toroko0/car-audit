# Candidate: AWS SQS Visibility Timeout Premature Expiry Redelivery

Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Setting message visibility timeouts shorter than worst-case worker processing duration causes SQS to redeliver messages to parallel consumers. Set visibility timeout to at least 3 times p99 processing duration.
Source Context: SQS queue worker consumer loop
Evidence: Worker processing a 45-second task lost visibility after 30 seconds, causing a second worker to execute the duplicate job.
