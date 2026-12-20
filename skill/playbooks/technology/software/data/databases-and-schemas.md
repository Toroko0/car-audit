---
id: technology/software/data/databases-and-schemas
pillar: technology
subdomain: software
tags: [sql, indexing, transactions, locking, schema-design]
file_types: ["*.sql", "*.prisma", "*.py", "*.ts", "*.go", "*.java", "*.kt"]
---
# Domain Playbook: Databases & Schemas

*Covers: Relational and document data modeling, constraints, indexing, isolation levels, lock contention, connection pooling, and data lifecycle.*

## Map
- **Entity & invariant layer**: Primary keys, foreign keys, `NOT NULL`, `CHECK` constraints, and unique composite keys enforced in the engine (not app code alone).
- **Access patterns & index plan**: Top-10 read/write queries mapped to B-tree/GIN/partial indexes and cardinality distributions.
- **Transaction & isolation boundary**: Read Committed vs Repeatable Read vs Serializable, optimistic version columns, and row-lock order.
- **Connection & pool topology**: App workers -> pooler (PgBouncer/RDS Proxy) -> primary/read replicas (`max_connections` budget).
- **Full data lifecycle**: Create -> read -> update -> archive -> soft/hard delete -> GDPR cascade/anonymize -> retention purge.

## Simulate
- **Concurrent write trace**: Simulate 2 concurrent workers debiting the same account or claiming the same inventory row under Read Committed; verify `SELECT ... FOR UPDATE`, atomic `UPDATE ... WHERE balance >= :amt`, or `version = version + 1` prevents lost updates and negative balances.
- **Query plan at 100x scale**: Run `EXPLAIN (ANALYZE, BUFFERS)` on synthetic 10M-row cardinality; flag `Seq Scan` or sort spills to disk when selectivity is `< 5%`, and verify composite index column order matches equality-before-range (`(tenant_id, status, created_at)`).
- **Connection pool math**: With `20` app pods x `15` pool connections = `300` connections against a DB with `max_connections = 200`; calculate overload and verify PgBouncer transaction pooling or reduced per-pod pool (`<= 8`).
- **Replica lag read-after-write trace**: User updates profile on primary and immediately redirects to `GET /profile` routed to a replica with `400ms` lag; verify read-your-writes pinning or primary fallback.
- **Hard-delete vs audit retention**: Trace deleting a user who owns historical invoices; verify `ON DELETE RESTRICT` or anonymization preserves financial ledger integrity instead of cascading invoice destruction.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Check-then-act outside transaction | Two simultaneous requests pass `SELECT` guard | Double spend, duplicate unique business records, overselling |
| Missing composite/FK indexes | Table grows past 100k rows; parent deletes lock child | Full-table scans, `10s+` p99 queries, cascading lock timeouts |
| Money stored as `FLOAT`/`DOUBLE` | Tax or split-billing rounding across 1,000 rows | Cent drift (`0.1 + 0.2 != 0.3`) fails ledger reconciliation |
| N+1 query loop in ORM | List endpoint loads 50 parents + 50 child queries | 51+ round-trips per request saturate DB CPU and pool |
| Long-lived transaction holding locks | App calls external HTTP API inside `BEGIN...COMMIT` | Connection pool drains and blocks unrelated writers |
| Unbounded `VARCHAR` / `JSONB` payloads | Client posts 10 MB blob or unindexed JSON filter | TOAST bloat, sluggish backups, and seq-scan CPU spikes |
| Missing `tenant_id` in unique index | Tenant B creates slug already used by Tenant A | Cross-tenant conflict error or tenant data collision |

## Edge Cases
- **Deadlock via inconsistent lock order**: Tx1 locks `Account A` then `B`; Tx2 locks `B` then `A`; enforce canonical ascending ID sort before locking multiple rows.
- **Clock & timezone precision**: Using `TIMESTAMP` without time zone or truncating microseconds breaks ordering; use `TIMESTAMPTZ` (UTC).
- **Soft-delete + unique constraint conflict**: `UNIQUE(email)` blocks re-registration after soft-delete; use partial unique index `WHERE deleted_at IS NULL`.
- **64-bit sequence / 32-bit `INT` overflow**: High-churn tables (`> 2.1B` inserts including rollbacks) exhaust signed 32-bit `SERIAL`; default to `BIGINT` / UUIDv7.
- **Cascade delete locks**: Deleting a parent with 500k children in one `DELETE` holds locks for minutes; chunk deletes (`LIMIT 1000`) asynchronously.

## Personas
- **Concurrent Double-Spender**: Fires 20 parallel requests to redeem a single-use promo code or withdraw the last $50.
- **100x Data Growth Year**: Evaluates every query and index when 10k dev rows become 50M production rows with skewed tenant distribution.
- **Lagging Read Replica**: Serves 200ms–2s stale data immediately after a user writes a form and refreshes the page.
- **GDPR Erasure Auditor**: Requests immediate PII deletion while demanding immutable 7-year financial invoice totals remain balanced.

## Line-Level & Implementation Checks
- **Transactional race & lock-order safety**: Verify balance/inventory/quota updates use `SELECT ... FOR UPDATE`, atomic `UPDATE ... WHERE balance >= :amt`, or `version = version + 1`, and lock multiple rows in canonical ascending ID order.
- **No external I/O inside DB transactions**: Check `BEGIN...COMMIT` / `prisma.$transaction` blocks do not perform HTTP calls or sleep, which exhausts connection pools and holds row locks.
- **Parameterized queries & N+1 elimination**: Confirm zero string-interpolated SQL (`f"SELECT ... {x}"`), and list endpoints batch-load relations (`WHERE id = ANY($1)`) instead of querying inside `for` loops.
- **Money & timestamp column types**: Verify currency uses `BIGINT` minor units or `NUMERIC(p,s)` (never `FLOAT`/`DOUBLE`) and timestamps use `TIMESTAMPTZ`.

## Verification Commands
- `sqlfluff lint db/` / `npx prisma validate` — validates SQL/Prisma schema syntax, constraints, and index definitions.
- `pytest -q tests/db/` / `go test -race ./...` — runs concurrent double-spend, deadlock, and tenant-isolation tests.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **B-Tree Page Split Churn**: Storing large, unbounded text or BLOB columns directly inline within a relational table causes severe page splits and low index density during B-Tree traversals. Fix: Store large text payloads out-of-line (e.g., using S3 or TOAST / off-page storage) and keep core relational rows under 1KB.
- **NoSQL Hot Partition Throttling**: Append random suffixes or use compound partition keys in NoSQL databases to distribute write-heavy workloads evenly across partitions.
- **Application Level Cascades**: Enforce foreign key constraints with ON DELETE CASCADE at the database level rather than relying entirely on application code.
- **Soft Delete Unique Constraint Race**: Include the deletion timestamp or status flag in unique database constraints to allow recreation of soft-deleted records.
- **Blocking Index Creation**: Always use CONCURRENTLY (or engine equivalent) when creating indexes on live production tables to prevent blocking writes.
- **DB Connection Leak on Error**: Always use context managers or finally blocks for DB connections to prevent pool starvation during error bursts.
- **Autoscaling Connection Storm**: Calculate the maximum absolute database connections (`max_pods * connections_per_pod`) to ensure aggressive auto-scaling does not exceed the database server's hard connection limit.
- **Transaction Log Exhaustion**: Batch large data backfills (e.g., UPDATE 10 million rows) into chunks of 10,000 rows to prevent blowing up the transaction log/WAL.
- **Unhandled DB Deadlock**: Catch serialization and deadlock exceptions and implement application-level retries with exponential backoff.
- **Blocking Enum Alteration**: Use lookup tables with foreign keys instead of native ENUM types if the allowed values change frequently to avoid table locks.
- **SELECT FOR UPDATE Blocking**: Use SELECT FOR UPDATE SKIP LOCKED for queue-like workloads to prevent workers from blocking each other on the same rows.
- **Missing Foreign Key Index**: Always create indexes on foreign key columns to prevent full table scans when cascading deletes or filtering by relations.
