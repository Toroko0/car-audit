# Candidate: RabbitMQ Channel Closure Unacked Message Requeue
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Closing RabbitMQ channels before acknowledging processed messages triggers unacked message requeue loops -> Acknowledge message delivery strictly before closing consumer AMQP channels.
Source Context: Asynchronous worker processing messages from RabbitMQ exchange
Evidence: Unacknowledged messages return to queue head on channel termination causing duplicate processing spikes
