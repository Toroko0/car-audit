---
id: technology/software/data/migrations-and-backups
pillar: technology
subdomain: software
tags: [migrations, backups, restore-drill, zero-downtime, ddl]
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

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
