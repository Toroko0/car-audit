---
id: technology/software/data/databases-and-schemas-part-2
pillar: technology
subdomain: data
tags: [sql, indexing, transactions, locking, schema-design]
file_types: ["*.sql", "*.prisma", "*.py", "*.ts", "*.go", "*.java", "*.kt"]
---
# Domain Playbook: Databases And Schemas (Part 2)

*Covers: Additional edge cases overflowed from `databases-and-schemas.md`.*

## Map
- Identify modules, entry points, and configuration relevant to databases and schemas (part 2).

## Simulate
- Trace failure states, boundary inputs, concurrency races, and lifecycle interruptions.

## Typical Failures
| Failure Mode | Signal | Impact |
| :--- | :--- | :--- |
| Unhandled boundary state | Missing guard or cleanup | Runtime crash or stale state |

## Edge Cases
- Verify error handling, resource cleanup, and version/platform compatibility gates.

## Personas
- **End User**: Expects reliable, responsive behavior without silent failures or crashes.

## Line-Level & Implementation Checks
- Check guards, nullability, bounds, thread affinity, and cleanup in `finally`/teardown hooks.

## Verification Commands
```bash
npm test
```

## Learned Edge Cases
- Iterating through a collection of parent entities and accessing a lazily-loaded child relationship inside a loop issues N individual database queries, causing severe latency spikes. Fix: Use eager loading (JOIN FETCH or select_related / prefetch_related) to load all parent and child entities in a single unified SQL query.

*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Publishing entity state updates across multiple Kafka partitions without using a consistent partition key (like ccount_id) destroys chronological event ordering. Fix: Set the partition key explicitly to the unique entity identifier to guarantee all state updates for that entity route to the same partition.
- Consuming stream events without a Dead Letter Queue (DLQ) causes un-parseable 'poison pill' messages to repeatedly crash consumers, blocking partition offset progression indefinitely. Fix: Catch deserialization and schema validation errors, log the raw payload, and route unprocessable messages directly to a Dead Letter Queue topic.
- Calling session-level `pg_advisory_lock()` through a transaction-mode pooler (such as PgBouncer) binds the lock to a backend connection that may be reassigned before `pg_advisory_unlock()`. Use `pg_advisory_xact_lock()` or a direct non-pooled connection.
- Opening direct TCP PostgreSQL connections from autoscaling serverless functions without an external connection pooler (such as PgBouncer or RDS Proxy) exhausts `max_connections` during traffic bursts. Route serverless DB traffic through a managed pooler.
- Running `SELECT COUNT(*)` for pagination totals or dashboard counters on large PostgreSQL tables forces a full heap or index-only scan because MVCC visibility must be checked per tuple. Use `pg_class.reltuples` for estimates or keyset pagination.
- Creating a default B-tree index on a PostgreSQL `jsonb` column does not accelerate `@>`, `?`, or `?|`/`?&` containment queries, causing sequential scans. Create a `GIN` index (`USING GIN (col jsonb_path_ops)`) for containment workloads.
- Leaving database connections in `idle in transaction` state (e.g., an unhandled exception before `ROLLBACK`) holds back the global `xmin` horizon, preventing `VACUUM` from reclaiming dead tuples. Set `idle_in_transaction_session_timeout` to automatically terminate abandoned transactions.
- Evaluating `WHERE id NOT IN (SELECT ref_id FROM t)` returns zero rows whenever `t.ref_id` contains even one `NULL` value because `id != NULL` evaluates to `UNKNOWN`. Use `NOT EXISTS` or add `WHERE ref_id IS NOT NULL` inside the subquery.
- Using `LIMIT 20 OFFSET 100000` forces the database to scan and discard 100,000 rows on every page request, causing CPU spikes and timeouts. Use keyset (cursor) pagination with an indexed `(created_at, id)` tuple instead.
- Routing a user's immediate `GET` after a `POST`/`PUT` to an asynchronous read replica causes the user to see stale pre-update state whenever replication lag exceeds a few milliseconds. Pin post-write reads to the primary for a short session window or pass the LSN/version token.
- Running OLTP database roles without a default `statement_timeout` allows a single unindexed `JOIN` or aborted client query to run for hours and saturate all CPU cores. Set a bounded `statement_timeout` (e.g., 5-30s) on OLTP application roles.
- Executing a `SELECT` followed by `UPDATE` to modify a balance or counter under PostgreSQL default `READ COMMITTED` isolation allows concurrent transactions to overwrite each other. Use `SELECT ... FOR UPDATE` or an atomic `UPDATE ... SET col = col - $1`.
- Defining a `FOREIGN KEY ... ON DELETE CASCADE` (or `RESTRICT`) in PostgreSQL does not automatically create an index on the referencing child column, causing parent `DELETE` or `UPDATE` operations to sequentially scan the child table. Always index foreign-key columns on child tables.
- Disabling autovacuum or holding long-running transactions prevents PostgreSQL from freezing old transaction IDs (`XID`), eventually forcing an emergency read-only shutdown to prevent wraparound. Keep autovacuum enabled and alert on `age(datfrozenxid)`.
- Executing `VACUUM FULL` on a bloated production PostgreSQL table acquires an `ACCESS EXCLUSIVE` lock for the entire table rewrite, blocking all reads and writes for minutes or hours. Use `pg_repack` or online partitioning to reclaim disk space without downtime.
- Use `SERIALIZABLE` isolation or explicit row locking (`SELECT ... FOR UPDATE`) when concurrent transactions mutate shared counters or balances under Read Committed isolation.
- Executing Raft consensus log compaction (snapshotting) before slow follower nodes have caught up forces full snapshot transfers over the network instead of lightweight log deltas. Fix: Configure log retention thresholds (max-log-entries-retained) to keep a buffer of committed log entries past the snapshot index.
- Querying an asynchronously replicated database read-replica immediately after issuing a write to the primary leader returns stale data due to replication lag. Fix: Enforce 'read-your-own-writes' consistency by routing queries to the primary node for a short window (e.g., 5 seconds) after a user write.
- Executing Room database queries synchronously on the main thread causes Application Not Responding (ANR) errors. Fix: Use Kotlin coroutines (suspend functions) or Flow to observe database changes on a background dispatcher.
- Using `COUNT(column_name)` instead of `COUNT(*)` skips rows where `column_name` is `NULL`, undercounting total records in pagination and analytics queries. Use `COUNT(*)` for row counts and `COUNT(col)` only when intentionally counting non-null values.
- Querying `WHERE name LIKE '%foo%'` or `ILIKE '%foo%'` with a leading `%` cannot use a standard B-tree index, forcing a full sequential table scan. Use a `GIN` trigram index (`pg_trgm`) or full-text search (`tsvector`) for substring matching.
- Binding unescaped user input to a SQL `LIKE` or `ILIKE` parameter still interprets `%` and `_` as wildcards, causing unintended matches or full-table-scan DoS. Escape `\`, `%`, and `_` before binding and specify `ESCAPE '\'`.
- Keeping a read transaction open in SQLite WAL mode blocks checkpointing past that reader's snapshot, causing the `-wal` file to grow unboundedly. Keep read transactions short-lived and close prepared statements promptly.
- Holding a long-lived read transaction in SQLite WAL mode prevents checkpointing past that reader's snapshot, causing the `-wal` file to grow without bound under continuous writes. Keep read transactions short-lived and run periodic `PRAGMA wal_checkpoint(TRUNCATE)`.
- Always create database indexes on foreign key columns in child tables to avoid full table scans and severe table-level lock contention during cascading parent deletes.
- Omitting a database index on a child table's foreign key column forces the relational engine to perform full table scans during parent row deletions, triggering widespread row and table locks. Fix: Create explicit B-tree indexes on all foreign key columns across child tables in migration scripts.

