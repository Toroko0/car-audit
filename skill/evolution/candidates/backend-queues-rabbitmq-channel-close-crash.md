# Candidate: RabbitMQ Channel Unhandled Exception Shutdown Crash

Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Publishing to a non-existent exchange or queue closes the AMQP channel, causing subsequent publish calls on the closed channel to crash the worker process. Handle channel error events and recreate closed channels.
Source Context: RabbitMQ AMQP client channel manager
Evidence: Publishing to a missing exchange closed channel, causing worker process to crash on next publish attempt.
