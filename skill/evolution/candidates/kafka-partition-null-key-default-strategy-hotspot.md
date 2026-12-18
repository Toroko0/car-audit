# Candidate: Kafka Partition Null Key Default Strategy Hotspot

Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Publishing event streams with missing or null partition keys forces all non-keyed events onto a single broker partition; enforce mandatory non-null partition key validation or use sticky round-robin partitioning strategies.
Source Context: Microservices event stream producer partitioner
Evidence: Single Kafka partition reached 100 percent disk usage and high consumer lag while remaining 15 partitions had zero lag, caused by legacy producer emitting null keys for guest checkout events.
