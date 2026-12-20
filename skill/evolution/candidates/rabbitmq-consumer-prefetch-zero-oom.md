# Candidate: RabbitMQ Consumer Prefetch Zero OOM
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Always configure a finite prefetch limit (`channel.prefetch(n)`) on AMQP message queue consumers; leaving prefetch unlimited allows brokers to flood slow consumers with unacknowledged messages, causing Out-Of-Memory (OOM) crashes.
Source Context: Node.js / Python microservice consuming high-throughput RabbitMQ queues
Evidence: A consumer processing slow database writes experienced an OOM crash because RabbitMQ delivered 500,000 unacked messages simultaneously due to an omitted prefetch setting.