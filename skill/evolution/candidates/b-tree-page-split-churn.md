# Candidate: B-Tree Page Split Churn
Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Storing large, unbounded text or BLOB columns directly inline within a relational table causes severe page splits and low index density during B-Tree traversals. Fix: Store large text payloads out-of-line (e.g., using S3 or TOAST / off-page storage) and keep core relational rows under 1KB.
Source Context: designing the schema for a blogging platform storing full HTML post contents.
Evidence: Simple SELECT id, title FROM posts queries require reading 100x more disk pages than necessary, slowing down pagination latency.
