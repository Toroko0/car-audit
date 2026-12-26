---
id: technology/software/data/migrations-and-backups
pillar: technology
subdomain: software
tags: [migrations, backups, restore-drill, zero-downtime, ddl]
file_types: ["*.sql", "*.prisma", "*.py", "*.sh", "*.yaml", "*.yml"]
---
# Domain Playbook: Migrations & Backups

*Covers: Schema migrations, zero-downtime expand-contract deploys, backfill jobs, automated backups, PITR, and verified restore drills.*

## Map
- **Migration sequence**: Expand (additive DDL) -> deploy dual-write app -> chunked backfill -> verify parity -> contract (drop old column/constraint in later release).
- **Lock & compatibility window**: Every DDL statement classified by lock level (`ACCESS EXCLUSIVE` vs metadata-only) across N and N-1 app instances.
- **Backup & WAL/binlog tier**: Full snapshots, continuous transaction logs for Point-In-Time Recovery (PITR), and cross-region immutable copies.
- **Recovery objectives**: Explicit `RPO` (max tolerable data loss, e.g., `<= 5 min`) and `RTO` (max restore duration, e.g., `<= 30 min`).
- **Verification cadence**: Automated restore-and-query drill schedule, not just "snapshot job exited 0".

## Simulate
- **Rolling-deploy N-1 compatibility check**: App v1 (still running on 50% of pods during rollout) reads/writes the schema *after* migration runs; verify no column renames, drops, or `NOT NULL` additions without default/expand-contract break v1.
- **Lock-queue starvation simulation**: On PostgreSQL, `ALTER TABLE orders ADD COLUMN ...` or `CREATE INDEX` (non-concurrent) requests `ACCESS EXCLUSIVE` / `SHARE` lock; if a slow analytics query is running, the `ALTER` queues and blocks *all* subsequent `SELECT`/`INSERT` queries. Verify `lock_timeout = '2s'`, `statement_timeout`, and `CREATE INDEX CONCURRENTLY`.
- **Backfill rate & bloat math**: Backfilling `20M` rows in one `UPDATE` doubles table size (MVCC dead tuples) and saturates replication lag; verify batched updates (`1,000-5,000` rows/tx, `50-100ms` sleep, replica-lag gate `< 5s`).
- **Create -> Migrate -> Backup -> RESTORE -> Verify trace**: Walk an actual restore to an isolated instance, measure wall-clock `RTO` (download + snapshot mount + WAL replay), and run row-count + checksum verification.
- **Rollback safety check**: Verify down-migration or forward-fix plan when data has already been written under the new schema.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Untested backups ("write-only") | Production corruption requires restore | Backup encrypted with lost KMS key, corrupt, or takes 9 hours |
| Destructive DDL in same deploy as code | `DROP COLUMN` runs before old pods drain | Rolling deploy throws `column does not exist` 500s |
| Unbounded single-tx backfill | `UPDATE big_table SET col = ...` | Table lock, WAL disk full, replication breaks, OOM |
| Blocking `CREATE INDEX` in prod | Migration omits `CONCURRENTLY` / `ALGORITHM=INPLACE` | Full write outage for duration of index build |
| `ADD CONSTRAINT` full-table validation | Adding `NOT NULL` or `FK` without `NOT VALID` | Holds `ACCESS EXCLUSIVE` lock scanning millions of rows |
| Same-account / unisolated backups | Attacker or bug compromises primary cloud account | Backups deleted alongside production database |
| Missing pre-migration snapshot check | Migration fails halfway through non-transactional DDL | Partial schema state with no fast clean recovery point |

## Edge Cases
- **`CREATE INDEX CONCURRENTLY` failure leaves `INVALID` index**: Must detect `indisvalid = false`, `DROP INDEX CONCURRENTLY`, and recreate cleanly.
- **Trigger/CDC lag during dual-write**: Schema changes on tables subscribed by Debezium/Logical Replication can stall replication slots and fill primary disk with unconsumed WAL.
- **Enum alterations inside transactions**: Postgres `< 12` or mixed DDL blocks reject `ALTER TYPE ... ADD VALUE` inside explicit `BEGIN/COMMIT`.
- **Snapshot isolation vs `pg_dump` lock**: Running `pg_dump` without `--single-transaction` or alongside concurrent DDL triggers `snapshot too old` or schema mismatch errors.
- **Cold backup restore throughput throttling**: Cloud EBS volumes restored from snapshots lazy-load from S3 on first read, causing 10x slower queries unless pre-warmed.

## Personas
- **Mid-Rollout N-1 Pod**: Still running yesterday's binary for 4 minutes while the new schema migration has already landed.
- **Long-Running Report Query**: Holds an `ACCESS SHARE` lock for 90 seconds right when a migration requests `ACCESS EXCLUSIVE`.
- **3 AM Ransomware / Fat-Finger `DELETE`**: Wipes a critical table without a `WHERE` clause and demands recovery to `t - 60 seconds`.
- **Corrupted Snapshot Archive**: Passed every daily backup job status check for 6 months because nobody ever ran `RESTORE`.

## Line-Level & Implementation Checks
- **Lock-timeout & non-blocking DDL**: Verify Postgres migrations set `SET lock_timeout = '2s';` before `ALTER TABLE`, use `CREATE INDEX CONCURRENTLY`, and add constraints with `NOT VALID` + separate `VALIDATE CONSTRAINT`.
- **Expand-contract N-1 safety**: Check migration PRs never `DROP COLUMN`, `RENAME COLUMN`, or add `NOT NULL` without a default in the same release as app code that reads the new column.
- **Batched backfill bounds**: Confirm data backfill scripts update `1,000-5,000` rows per transaction with `WHERE id > $cursor LIMIT $batch`, sleep intervals, and replica-lag checks.
- **Restore script verification**: Verify backup/restore scripts use `pg_dump --single-transaction` (or PITR WAL replay) and run a post-restore row-count/checksum assertion.

## Verification Commands
- `sqlfluff lint migrations/` / `npx prisma migrate diff` — checks migration SQL safety and schema drift.
- `rg -n "CREATE INDEX (?!CONCURRENTLY)" migrations/ 2>/dev/null || true` — flags blocking non-concurrent index creations in production migrations.
## Learned Edge Cases
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- Dumping large PostgreSQL databases with default plain-SQL `pg_dump > dump.sql` forces single-threaded `psql` restores that take hours during an outage. Use custom directory format (`pg_dump -Fc` or `-Fd`) so `pg_restore -j <N>` can parallelize table and index loads.
- Creating indexes concurrently (`CREATE INDEX CONCURRENTLY`) inside Prisma migration transactions throws syntax errors because Prisma wraps migrations in explicit transactions -> Run concurrent index creation outside transactions.
- **PITR WAL Archiving Retention Window**: Configure automated Point-In-Time Recovery (PITR) WAL archiving retention windows of at least 7 to 30 days to protect production databases against silent data corruption bugs.
- **Database Migration Transactional DDL**: Execute database schema migrations within transactional DDL blocks (`BEGIN ... COMMIT`) to ensure atomic application and prevent partial schema states when errors occur.
- When running a schema validation or migration rehearsal on production with default lock timeouts, blocking DDL can queue behind long reads and stall writes; run rehearsals on a restored clone or enforce strict lock_timeout and statement_timeout guards.
- **Adding NOT NULL Constraint Directly Locks Production Table**: Running `ALTER TABLE ... ADD CONSTRAINT ... NOT NULL` on a large PostgreSQL table acquires an `ACCESS EXCLUSIVE` lock while scanning every row, blocking all reads and writes. Add a `CHECK (col IS NOT NULL) NOT VALID` constraint, `VALIDATE CONSTRAINT` online, then promote to `NOT NULL`.
- Setting automated backup retention to seven days causes silent logical corruption discovered two weeks later to overwrite every clean recovery point. Configure tiered retention with at least 30 days of daily immutable snapshots plus monthly archives sized beyond the worst-case detection lag.
- When trusting daily database snapshots solely because upload jobs exit green, corrupt dumps or missing decryption keys stay hidden until outage recovery; run an automated monthly restore into an isolated scratch instance.
