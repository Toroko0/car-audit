# Candidate: PubSub Dropped Messages
Target: playbooks/technology/software/data/caching-and-search.md
Rule: Do not use Redis Pub/Sub for critical events; it is fire-and-forget. Use Redis Streams or Kafka for guaranteed delivery.
Source Context: Order processing pipeline
Evidence: A brief network partition caused 50 order creation events to be permanently lost.
