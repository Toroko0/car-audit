# Candidate: Data Skew Boolean Partitioning
Target: playbooks/technology/data-and-science/_index.md
Rule: Partitioning a massive dataset on a distributed processing framework (like Spark) using a low-cardinality column (e.g., a boolean is_active flag) forces all active records onto a single worker node. Fix: Partition by high-cardinality keys like date or apply salt to distribute the skewed data evenly.
Source Context: running a nightly aggregation job on 500 million user records.
Evidence: One Spark executor runs out of memory (OOM) and crashes after hanging for hours, while the other executors sit idle.
