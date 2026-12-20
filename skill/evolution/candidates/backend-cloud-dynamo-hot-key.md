# Candidate: NoSQL Hot Partition Throttling
Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Append random suffixes or use compound partition keys in NoSQL databases to distribute write-heavy workloads evenly across partitions.
Source Context: NoSQL event tracking table
Evidence: Logging all events under a single current date partition key throttled writes heavily while other partitions sat idle.
