# Candidate: High Max Receive Count
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Keep the maximum receive count (retries) relatively low (e.g., 3-5) before moving a message to the DLQ to prevent blocking the queue with poison pills.
Source Context: RabbitMQ consumer setup
Evidence: A bug caused a message to fail processing, but the queue retried it 100 times, delaying the processing of thousands of healthy messages.
