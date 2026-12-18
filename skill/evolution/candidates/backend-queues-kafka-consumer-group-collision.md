# Candidate: Kafka Consumer Group ID Collision Partition Stealing

Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Reusing the same group.id across distinct microservice environments causes consumer groups to steal partitions from each other. Enforce environment-prefixed unique consumer group names.
Source Context: Kafka consumer group configuration manager
Evidence: Staging worker subscribing with production group ID stole 50% of production topic partitions.
