# Candidate: Kafka Consumer Rebalance Poison Pill Infinite Batch Loop

Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Unhandled deserialization exceptions on single poison pill messages cause consumer thread crashes that trigger repeated Kafka group rebalances. Catch deserialization errors explicitly and route poison pill payloads to a dead-letter queue.
Source Context: Kafka consumer group batch processor
Evidence: One malformed JSON message in Kafka partition triggered endless consumer restarts and group rebalance loops.
