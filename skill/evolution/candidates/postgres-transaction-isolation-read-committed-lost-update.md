# Candidate: PostgreSQL READ COMMITTED read-modify-write lost update

Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Executing a `SELECT` followed by `UPDATE` to modify a balance or counter under PostgreSQL default `READ COMMITTED` isolation allows concurrent transactions to overwrite each other. Use `SELECT ... FOR UPDATE` or an atomic `UPDATE ... SET col = col - $1`.
Source Context: Concurrent wallet balance or inventory decrement in PostgreSQL
Evidence: PostgreSQL transaction isolation documentation notes `READ COMMITTED` re-evaluates `WHERE` clauses but does not prevent lost updates from application-level read-modify-write.
