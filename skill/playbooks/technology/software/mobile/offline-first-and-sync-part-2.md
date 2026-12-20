---
id: technology/software/mobile/offline-first-and-sync-part-2
pillar: technology
subdomain: mobile
tags: ["mobile", "edge-cases", "audit", "part-2", "overflow"]
file_types: ["*.kt", "*.java", "*.xml"]
---
# Domain Playbook: Offline First And Sync (Part 2)

*Covers: Additional edge cases overflowed from `offline-first-and-sync.md`.*

## Map
- Identify modules, entry points, and configuration relevant to offline first and sync (part 2).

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
./gradlew lintDebug testDebugUnitTest
```

## Learned Edge Cases
- **[LocalBroadcastManager Deprecated]**: Synchronous and error prone -> Migrate to LiveData, StateFlow, or SharedFlow for in-app events

*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **[GnssStatus Callback]**: First callback takes time -> Don't block UI waiting for satellite fix, show a scanning indicator
- **[NsdManager Concurrent resolveService Serialization]**: Calling `NsdManager.resolveService()` concurrently for multiple discovered mDNS services on Android < 13 throws `FAILURE_ALREADY_ACTIVE`; serialize `resolveService()` calls through a single-item queue or mutex.
- **[AsyncTask Deprecated]**: Leaks memory and crashes on rotation -> Migrate to Kotlin Coroutines or java.util.concurrent
- **[NetworkOnMainThreadException]**: Synchronous socket read crashes -> Offload DNS lookups and socket writes to background dispatcher
- **[Paging 3 `LAUNCH_INITIAL_REFRESH` cold-start wipe]**: - **Paging 3 `LAUNCH_INITIAL_REFRESH` cold-start wipe**: Returning `InitializeAction.LAUNCH_INITIAL_REFRESH` unconditionally in `RemoteMediator.initialize()` discards fresh Room caches on every cold start; check cache staleness and return `SKIP_INITIAL_REFRESH` when valid.
- **[Paging 3 RemoteMediator Non-Transactional Refresh Cache Corruption]**: Clearing and inserting cached items and remote keys across separate DAO calls during `LoadType.REFRESH` without `database.withTransaction { ... }` exposes an empty or partially cleared table to `PagingSource` observers, causing UI flicker or broken `APPEND` keys -> Wrap `clearRemoteKeys()`, `clearAll()`, and `insertAll()` inside `database.withTransaction { ... }` and return `MediatorResult.Success(endOfPaginationReached)` atomically.
- **[Settings.System ReadOnly]**: Many keys are read-only to apps -> Store app-specific settings in SharedPreferences, not Settings.System
- **[Adapter NO_POSITION]**: Clicking item during async dataset removal returns NO_POSITION -> Check position != RecyclerView.NO_POSITION before accessing list data
- Restrict `RoomDatabase.Builder.allowMainThreadQueries()` to unit tests only (such as `Room.inMemoryDatabaseBuilder`); never enable it on production `Room.databaseBuilder()` instances.
- **[Room Asset DB]**: Corrupted asset DB causes unrecoverable crash on open -> Validate asset DB size/checksum before builder execution
- **[Room Database Corruption Recovery Hazard]**: Improper handling of room-database-corruption-recovery configuration without defensive exception handling leads to runtime crashes or resource leaks. -> Implement robust validation and lifecycle management for room-database-corruption-recovery.
- **[Room Multi-Instance Concurrency Deadlock]**: Opening multiple RoomDatabase instances concurrently against the same SQLite file without WAL mode enabled causes SQLITE_BUSY locking failures. -> Enable WAL journaling mode via RoomDatabase.Builder.setJournalMode(JournalMode.WRITE_AHEAD_LOGGING).
- **[Room Fallback to Destructive Migration Gap]**: Using `fallbackToDestructiveMigrationFrom(int...)` drops all data if a user upgrades from an unspecified version, or if multiple chained migrations fail at a specific step -> Always provide a comprehensive migration path or use the blanket `fallbackToDestructiveMigration()` if data loss is acceptable across all versions.
- **[Room Embedded Prefix]**: Multiple @Embedded of same type cause column name collisions -> Use the prefix property in @Embedded
- Keep `exportSchema = true` on Room `@Database` and commit exported JSON schemas so `MigrationTestHelper` can verify every schema migration.
- **[Room Flow Duplicates]**: Room invalidation emits for any table change, causing UI flicker -> Apply distinctUntilChanged() to Room Flow queries
- **[Room `Flow<List<T>>` table-wide invalidation storm]**: - **Room `Flow<List<T>>` table-wide invalidation storm**: Observing a filtered Room `Flow` without `.distinctUntilChanged()` re-emits on any unrelated write to the same table and triggers redundant Compose recompositions; append `.distinctUntilChanged()` in the repository/ViewModel.
- **[Room ForeignKey.CASCADE Silent Child Deletion on OnConflictStrategy.REPLACE]**: Using `@Insert(onConflict = OnConflictStrategy.REPLACE)` on a parent entity with `ForeignKey.CASCADE` executes a `DELETE` followed by an `INSERT`, silently wiping all child rows or throwing `SQLiteConstraintException` (code 787) -> Use `@Upsert` (Room 2.5+) or explicit `UPDATE` instead of `OnConflictStrategy.REPLACE` on parent tables with `CASCADE` foreign keys, and set `deferred = true` when circular references require transaction-commit validation.
- **[Room FTS Tokenization]**: Default simple tokenizer ignores special chars -> Use unicode61 tokenizer for FTS tables handling multi-language text
- **[Room @Fts4 Primary Key Must Be INTEGER Named rowid]**: Declaring a `@Fts4` Room entity with a non-`rowid` primary key or non-`INTEGER` primary key type fails Room's compile-time schema verification -> Omit `@PrimaryKey` on `@Fts4` entities or name it `@PrimaryKey @ColumnInfo(name = "rowid") val id: Long`, and query via `WHERE table MATCH :query`.
- **[Room Fts4 Virtual Table Query Hazard]**: Improper handling of room-fts4-virtual-table-query configuration without defensive exception handling leads to runtime crashes or resource leaks. -> Implement robust validation and lifecycle management for room-fts4-virtual-table-query.
- **[InvalidationTracker GC]**: Room uses weak references for observers -> Maintain a strong reference to the InvalidationObserver in your component
- **[Room InvalidationTracker Observer Table Leak]**: Calling RoomDatabase.invalidationTracker.addObserver() without removing the observer on component lifecycle destruction -> Remove invalidation observers explicitly using
- **[Room Destructive Migration]**: fallbackToDestructiveMigration wipes all user data on schema bump -> Only use for caches, implement proper Migrations for user data
- Enabling Room enableMultiInstanceInvalidation during high-frequency cross-process batch writes overflows Binder IPC transaction buffers and deadlocks on background invalidation callbacks. Scope bulk writes in small chunked transactions or use single-process database management with ContentProvider IPC.
- **[Room Multi-Process Invalidation and Auto-Close Deadlock]**: Writing to a Room database from a separate Android process without `enableMultiInstanceInvalidation()` silently fails to notify `InvalidationTracker` observers (`Flow`/`LiveData`) in the UI process, while combining `enableMultiInstanceInvalidation()` with `setAutoCloseTimeout()` can trigger `SQLiteDatabaseLockedException` when background invalidation callbacks collide with auto-close -> Enable `enableMultiInstanceInvalidation()` only when multiple processes share the same Room database, and never combine it with `setAutoCloseTimeout()`.
- Specify `observedEntities` on `@RawQuery` DAO methods whenever the return type is `Flow` or `LiveData`, listing every table whose mutations should trigger re-emission.
- Annotate every Room DAO method that returns a POJO with `@Relation` fields with `@Transaction` so Room executes the parent and child queries atomically.
- **[Room Relation N+1]**: @Relation without @Transaction causes N+1 queries -> Always annotate DAO methods returning @Relation with @Transaction
- **[Room `TypeConverter` enum `ordinal` corruption]**: - **Room `TypeConverter` enum `ordinal` corruption**: Persisting Kotlin `Enum.ordinal` integers in a `@TypeConverter` silently corrupts existing rows if enum values are reordered or inserted; always persist explicit `Enum.name` strings.
- **[Room @TypeConverter Nullability Mismatch on Nullable SQLite Columns]**: Defining `@TypeConverter` methods with non-nullable parameters (e.g., `Long` instead of `Long?`) for columns that can store SQLite `NULL` causes Room compile-time resolution failures or `NullPointerException` at runtime -> Always accept and return nullable types (`T?`) in `@TypeConverter` functions when the entity field or SQLite column can be `NULL`.
- **[Room WAL Auxiliary Files Missing During Naive Database Backup]**: Room enables `WRITE_AHEAD_LOGGING` (`JournalMode.WRITE_AHEAD_LOGGING`) by default on API 16+ non-low-RAM devices, so copying only the primary `.db` file without checkpointing or including `-wal` and `-shm` auxiliary files produces a corrupt or stale backup -> Either checkpoint/close the database before copying, or configure `.setJournalMode(RoomDatabase.JournalMode.TRUNCATE)` when single-file database portability is required.
- **[EncryptedSharedPreferences Size]**: Extreme decryption overhead on large files -> Use EncryptedSharedPreferences for tokens only, use EncryptedFile for large payloads
- **[SharedPreferences commit]**: Synchronous commit on UI thread causes ANR -> Use apply() for asynchronous writes
- Avoid synchronous `SharedPreferences` reads on the main thread during `Application.onCreate()` or `Activity.onCreate()`; pre-warm asynchronously or migrate to Jetpack `DataStore`.
- **[setViewBinder Null]**: Binder returning false falls back to default -> Return true in ViewBinder to prevent default text mapping
- Configure `PRAGMA auto_vacuum = FULL` before creating tables (or run `VACUUM` only when at least 2x the database size in free storage is available and handle `SQLiteFullException`).
- Always close raw `Cursor` instances returned by `SupportSQLiteDatabase.query()` or `ContentResolver.query()` using `.use {}` in Kotlin or `close()` in a `finally` block.
- **[CursorWindow 1MB]**: Row exceeding 1MB crashes Cursor -> Do not store large BLOBs in SQLite, store paths to files instead
- Call `db.setForeignKeyConstraintsEnabled(true)` inside `SQLiteOpenHelper.onConfigure()` when using foreign keys in raw `SQLiteOpenHelper` schemas.
- Store a normalized search column or use FTS4 or FTS5 with the `unicode61` tokenizer instead of relying on SQLite `LIKE` or `COLLATE NOCASE` for non-ASCII case-insensitive search.
- Chunk large ID lists into batches of `<= 900` items before passing them to `WHERE id IN (:ids)` in Room `@Query` or raw SQLite queries.
- Enforce bounded cache eviction (TTL or max-row/size limits) on local SQLite caches and catch `SQLiteFullException` gracefully on write paths.
- Use `SQLiteDatabase.beginTransactionNonExclusive()` instead of `beginTransaction()` when WAL mode is enabled so concurrent read transactions on other threads are not blocked.
- **[Non-Exclusive Transaction]**: Exclusive transactions lock WAL -> Use beginTransactionNonExclusive() for concurrent WAL reads
- Check for `-1L` when calling `SQLiteDatabase.insert()` or use `SQLiteDatabase.insertOrThrow()` so constraint violations are never silently ignored.
- Place `db.setTransactionSuccessful()` at the end of the `try` block and `if (db.inTransaction()) db.endTransaction()` in `finally` for every `SQLiteDatabase` transaction.
- Call `db.yieldIfContendedSafely()` periodically inside large `SQLiteDatabase` batch `INSERT` or `UPDATE` transactions so concurrent readers are not starved.
- Call `enableWriteAheadLogging()` or execute `PRAGMA` statements (such as `PRAGMA foreign_keys = ON`) inside `SQLiteOpenHelper.onConfigure()` rather than `onOpen()`.

