# Candidate: Producer Blocking UI
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Configure `max.block.ms` on Kafka producers and decouple event publishing from synchronous HTTP paths to prevent broker outages from freezing the web server.
Source Context: Web API logging events to Kafka
Evidence: When Kafka went down, all web API threads hung indefinitely waiting for the producer to fetch metadata, crashing the entire web tier.
