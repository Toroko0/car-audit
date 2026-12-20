# Candidate: Webhook Retry Storm Circuit Breaker
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Wrap outbound webhook and event notification queue workers in a circuit breaker with exponential backoff to prevent downstream subscriber outages from causing endless retry queues and resource starvation.
Source Context: Event-driven microservices dispatching webhooks to third parties
Evidence: When a major subscriber went offline, 200,000 webhook retry attempts flooded the internal Kafka topic every 30 seconds, starving other critical services of queue bandwidth.