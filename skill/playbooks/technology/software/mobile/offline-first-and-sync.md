---
id: technology/software/mobile/offline-first-and-sync
pillar: technology
subdomain: software
tags: [offline-first, mobile-sync, crdt, sqlite, idempotency]
file_types: ["*.kt", "*.java", "*.swift", "*.dart", "*.tsx"]
---
# Domain Playbook: Offline-First & Sync

*Covers: Local-first SQLite/Realm/IndexedDB storage, outbox mutation queues, conflict resolution, delta checkpoints, and reconnect sync.*

## Map
- **Local storage & outbox**: Durable local DB -> ordered mutation queue with client-generated UUIDs/idempotency keys -> UI reads local state optimistically.
- **Sync transport**: Cursor/delta pull (`since_checkpoint`) + batched push with explicit per-item ack/conflict status.
- **Conflict resolution policy**: Last-Write-Wins (server-monotonic clock, never raw client clock), field-level merge, CRDT, or manual conflict UI.
- **Schema & version evolution**: Local SQLite migration scripts across N-3 installed app versions + forward-compatible API sync payloads.
- **Storage & auth boundary**: Encrypted/OS-protected DB for sensitive data, wipe local DB on user logout/account switch.

## Simulate
- **Airplane-mode 4-hour offline trace**: Create 10 records, edit 3, delete 2 while offline; kill and cold-restart app; restore network and trace outbox replay order (`create -> edit -> delete`) verifying zero lost edits and zero duplicate server records.
- **Two-device concurrent edit conflict**: Device A edits `title` offline while Device B edits `status` and deletes/archives the parent online; reconnect Device A and verify deterministic resolution without silent data clobbering or FK crashes.
- **Client clock-skew attack/bug**: Set device clock backward by `24 hours` (or wrong timezone); verify server rejects client wall-clock timestamps as conflict authority and orders via server `seq` / Lamport clock.
- **Partial batch sync failure**: Outbox pushes 20 mutations and fails on item #11 (`422` validation or `409` conflict); verify items #1–10 commit/pop from outbox, #11 moves to conflict/quarantine state, and #12–20 aren't permanently wedged.
- **Logout & multi-account swap test**: Log out User A (`50` unsynced records in local SQLite) and log in User B on the same phone; verify User A's data is neither leaked to User B nor synced under User B's token.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Using client device clock for LWW | Phone clock skewed by DST, manual edit, or NTP lag | Old stale offline edit overwrites newer server state silently |
| Unordered / non-idempotent outbox retries | Flaky cell network drops response after server commit | Duplicate creates or out-of-order `UPDATE` before `CREATE` fails |
| One bad queued item blocks entire outbox | Server returns `400`/`409` for one offline edit | All subsequent user mutations freeze offline indefinitely |
| Missing local DB wipe on logout | Shared family/work tablet switches accounts | User B sees User A's cached PII and uploads A's queue as B |
| Full-dataset re-sync on every foreground | Database grows to `10,000+` items | Battery drain, cellular data spike, and `10s+` UI lockups |
| Ignoring SQLite schema downgrade/gaps | User upgrades straight from app v1.2 to v2.5 | Migration crashes on startup -> persistent launch crash loop |
| Unbounded attachment/media queue | User shoots 20 videos offline | Exhausts device flash storage; OS kills app or DB corrupts |

## Edge Cases
- **Tombstones & hard-delete resurrection**: If server hard-deletes a record, an offline client that hasn't synced misses the delete and re-uploads or orphans children; use soft-delete tombstones retained for `>= max_offline_window` (e.g., `90 days`) or force full resync beyond TTL.
- **OS-killed background sync mid-commit**: iOS/Android suspends app `10-30s` after backgrounding; wrap each outbox ack + checkpoint update in an atomic local SQLite transaction.
- **Parent-child dependency ordering in queue**: Creating a project then adding 3 tasks offline requires stable client UUIDs (or local-to-server ID mapping) before push.
- **Large initial bootstrap sync**: First login with `50k` rows hits HTTP timeout/OOM; stream paginated compressed snapshots with resumable cursors.
- **WebView / IndexedDB eviction**: iOS Safari / WKWebView may evict unpersisted browser storage after 7 days without interaction (`navigator.storage.persist()`).

## Personas
- **Subway & Flight Commuter**: Uses the app heavily for 6 hours with zero signal, force-quits twice, then lands in an airport with flaky 1-bar LTE.
- **24-Hour Clock-Skewed Tablet**: Has manual system time set 1 day behind real UTC time.
- **Shared-Device Shift Worker**: Logs out of Employee A and into Employee B on the same iPad 10 times a day.
- **3-Version-Behind Updater**: Skips 6 monthly releases and jumps from `v1.4` directly to `v2.0` with a full local outbox.

## Line-Level & Implementation Checks
- **Atomic outbox ack & cursor commit**: Verify local DB updates wrap outbox item deletion/status update and `sync_checkpoint` update in a single `db.transaction { ... }` so OS background kill cannot cause double-push or skipped pulls.
- **Poison-item isolation in push loops**: Check outbox push loops handle per-item `409`/`422` errors by moving the failing item to a `quarantined`/`conflict` status rather than aborting or blocking subsequent queued mutations.
- **Logout local-DB wipe**: Confirm logout/account-switch handlers explicitly `DELETE` / close and unlink local SQLite/Realm/IndexedDB stores *before* clearing auth tokens.
- **Parameterized SQLite & migration gaps**: Verify local SQLite queries use bound parameters (`?`) and migrations handle multi-version jumps (`v1 -> v4`) sequentially without destructive drops.

## Verification Commands
- `./gradlew testDebugUnitTest` / `flutter test` / `npm test` — runs outbox ordering, partial-batch failure, and logout-wipe tests.
- `npx tsc --noEmit` — validates sync payload, tombstone, and conflict-resolution types.
## Learned Edge Cases
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- **SQLite 2MB `CursorWindow` `BlobTooBigException`**: Storing large Base64 images, JSON blobs, or byte arrays in Room/SQLite exceeds the 2MB `CursorWindow` limit and crashes queries; save large payloads as files on disk and store only the file path/URI in the DB.
- **WebView `setSavePassword` Plaintext Leak**: Calling deprecated `webSettings.setSavePassword(true)` stores credentials in an unencrypted SQLite DB on older APIs -> Never enable `setSavePassword(true)`; rely on Android Autofill instead.
- Executing complex SQLite table alterations in Room migrations without disabling foreign key checks (`PRAGMA foreign_keys=OFF`) causes constraint violation crashes -> Wrap migration steps in explicit pragma toggles.
- **JobScheduler 100-Job Quota `IllegalStateException`**: Scheduling dozens of granular `JobScheduler` or distinct `WorkManager` tasks hits the OS 100-job per-UID limit and throws `IllegalStateException` -> Batch granular work into a local Room/SQLite queue processed by one `WorkManager` job via `ExistingWorkPolicy.APPEND`.
- **FileProvider Path Traversal Exception**: Calling `FileProvider.getUriForFile()` with a `File` path that is not explicitly declared in `filepaths.xml` throws an `IllegalArgumentException` -> Ensure the requested file path perfectly resolves within `<files-path>`, `<cache-path>`, or `<external-path>` declarations.
- Configure `PRAGMA auto_vacuum = FULL` before creating tables (or run `VACUUM` only when at least 2x the database size in free storage is available and handle `SQLiteFullException`).
- **Intent Parcel Limit**: Intents > 1MB crash the app with TransactionTooLargeException -> Pass large data via Room DB, files, or singletons
- **Room `TypeConverter` enum `ordinal` corruption**: Persisting Kotlin `Enum.ordinal` integers in a `@TypeConverter` silently corrupts existing rows if enum values are reordered or inserted; always persist explicit `Enum.name` strings.
- **SharedPreferences commit**: Synchronous commit on UI thread causes ANR -> Use apply() for asynchronous writes
