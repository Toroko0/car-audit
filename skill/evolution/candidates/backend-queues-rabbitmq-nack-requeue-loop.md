# Candidate: RabbitMQ Basic.Nack Requeue Infinite Loop Thundering Herd

Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Nacking failing RabbitMQ messages with requeue=True continuously re-delivers failing payloads to consumers at maximum throughput. Send failing messages to a dead-letter exchange after exceeding retry counts.
Source Context: RabbitMQ consumer message acknowledgment handler
Evidence: Unhandled exception caused 1,000 req/sec Nack requeue loop that spiked worker CPU to 100%.
