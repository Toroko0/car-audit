---
id: technology/software/mobile/offline-first-and-sync-part-3
pillar: technology
subdomain: mobile
tags: ["mobile", "edge-cases", "audit", "part-3", "overflow"]
file_types: ["*.kt", "*.java", "*.xml"]
---
# Domain Playbook: Offline First And Sync (Part 3)

*Covers: Additional edge cases overflowed from `offline-first-and-sync.md`.*

## Map
- Identify modules, entry points, and configuration relevant to offline first and sync (part 3).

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
- Override `SQLiteOpenHelper.onDowngrade()` if users can roll back app versions or downgrade database schemas, rather than relying on the default implementation.

*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Never modify `PRAGMA user_version` manually on a database managed by `SQLiteOpenHelper`; let `SQLiteOpenHelper` manage schema versioning via `onUpgrade()` and `onDowngrade()`.
- Always close `SQLiteStatement` instances created via `db.compileStatement(sql)` using `.use {}` in Kotlin or `close()` in a `finally` block.
- **[StorageManager getAllocatableBytes Before Large Cache Writes]**: Checking `StatFs.getAvailableBytes()` alone before writing large offline media or model files ignores purgeable OS cache space and triggers premature out-of-space errors on Android 8.0+ (API 26+) -> Query `StorageManager.getAllocatableBytes(uuid)` and call `StorageManager.allocateBytes(uuid, bytes)` (API 26+) so the system can clear cached files from other apps if needed.
- **[StrictMode DiskRead]**: Initializing SharedPreferences reads from disk synchronously -> Pre-warm SharedPreferences in Application.onCreate() on a background thread
- **[WearOS DataClient putDataItem Nonce]**: `WearOS` `DataClient.putDataItem()` silently skips syncing if `DataMap` bytes match the previous item; include a monotonic timestamp or nonce field whenever a sync must trigger `onDataChanged()`.
- Do not configure WorkManager `setBackoffCriteria()` delays below `WorkRequest.MIN_BACKOFF_MILLIS` (10 seconds) or above `MAX_BACKOFF_MILLIS` (5 hours) expecting sub-10s retries.
- Guard against empty `List<OneTimeWorkRequest>` before calling `WorkManager.beginWith(list)` or `WorkContinuation.then(list)` on dynamically built work chains.
- Use `WorkManager.cancelUniqueWork(uniqueName)` (or feature-namespaced tags) instead of `cancelAllWorkByTag()` with generic tags like `"sync"`.
- **[WorkManager NetworkConstraint Delay]**: Enqueuing WorkRequest with Constraints.Builder().setRequiredNetworkType(NetworkType.UNMETERED) on metered data networks causes silent background sync stalling indefinitely. -> Provide fallback periodic work requests with relaxed network constraints or clear user notifications.
- **[WorkManager Constraints StorageNotLow Eviction Stall]**: Setting setRequiresStorageNotLow(true) on non-critical background synchronization workers -> Avoid StorageNotLow constraints on background data sync tasks to prevent worker execution cancellation during low internal storage warnings.
- **[CoroutineWorker Cancellation]**: Swallowing CancellationException marks cancelled work as failed -> Rethrow CancellationException in catch blocks
- **[Workmanager Custom Worker Factory Hazard]**: Improper handling of workmanager-custom-worker-factory configuration without defensive exception handling leads to runtime crashes or resource leaks. -> Implement robust validation and lifecycle management for workmanager-custom-worker-factory.
- Never pass payloads exceeding `Data.MAX_DATA_BYTES` (10,240 bytes) to WorkManager `setInputData()` or `ListenableWorker.Result.success(data)`; pass lightweight IDs or file URIs instead.
- **[WorkManager enqueueUniquePeriodicWork REPLACE vs KEEP/UPDATE Disruption]**: Calling `enqueueUniquePeriodicWork()` with `ExistingPeriodicWorkPolicy.REPLACE` cancels and deletes the existing periodic work chain on every app launch, causing unintended task restarts and dropped executions -> Use `ExistingPeriodicWorkPolicy.KEEP` to preserve an already-scheduled periodic worker, or `ExistingPeriodicWorkPolicy.UPDATE` when modifying constraints or input data without canceling the work chain.
- **[WorkManager CoroutineWorker Crash on setExpedited() Without getForegroundInfo()]**: Calling `setExpedited()` on a `OneTimeWorkRequest` backed by a `CoroutineWorker` without overriding `suspend fun getForegroundInfo()` throws `IllegalStateException` / `NotImplemented` on Android < 12 when WorkManager falls back to a foreground service -> Always override `getForegroundInfo()` in any `CoroutineWorker` scheduled with `setExpedited()`.
- **[Expedited Quota]**: Out of quota throws exception if policy is RUN_AS_NON_EXPEDITED_WORK_REQUEST and app is restricted -> Catch exception or use standard work
- **[Workmanager Foreground Info Notification Hazard]**: Improper handling of workmanager-foreground-info-notification configuration without defensive exception handling leads to runtime crashes or resource leaks. -> Implement robust validation and lifecycle management for workmanager-foreground-info-notification.
- **[WorkManager Foreground Completion Race]**: Invoking `ListenableWorker.setForegroundAsync()` concurrently as the worker's background work finishes can throw `ForegroundInfo` service dispatch exceptions or leave dangling foreground notifications if worker result is returned before binder callback settles -> Ensure `setForegroundAsync()` completes its future before returning WorkerResult.success() or handle cancellation gracefully.
- **[WorkManager Reactive Observation via getWorkInfosForUniqueWorkFlow]**: Polling `WorkManager.getWorkInfosForUniqueWork(name).get()` on the main thread blocks UI or misses intermediate `WorkInfo.State.RUNNING` progress updates -> Collect `workManager.getWorkInfosForUniqueWorkFlow(name)` inside `repeatOnLifecycle(Lifecycle.State.STARTED)` to observe state, progress, and output data reactively without leaks.
- **[WorkManager HTTP transient retry storm]**: - **WorkManager HTTP transient retry storm**: Returning `Result.retry()` on HTTP 429/503 without an explicit backoff policy triggers rapid retries that hammer overloaded servers and drain battery; configure `setBackoffCriteria(BackoffPolicy.EXPONENTIAL, ...)` on the `WorkRequest`.
- **[Periodic InitialDelay]**: initialDelay on PeriodicWorkRequest only applies to the first run -> Calculate dynamic delays inside the worker if needed per-run
- Pass `OutOfQuotaPolicy.RUN_AS_NON_EXPEDITED_WORK_REQUEST` instead of `DROP_WORK_REQUEST` to `setExpedited()` whenever the work must still execute if expedited quota is exhausted.
- **[WorkManager PeriodicWorkRequest 15-Minute Minimum Interval Clamping]**: Scheduling a `PeriodicWorkRequest` with a repeat interval shorter than `PeriodicWorkRequest.MIN_PERIODIC_INTERVAL_MILLIS` (15 minutes) or flex duration below `MIN_PERIODIC_FLEX_MILLIS` (5 minutes) is silently clamped by `JobScheduler` / WorkManager to 15 minutes, causing missed sub-15-minute polling expectations -> Design periodic background sync for >= 15-minute intervals, or chain/reschedule `OneTimeWorkRequest`s when shorter intervals are genuinely required.
- **[WorkManager `PeriodicWorkRequest` duplication/reset]**: - **WorkManager `PeriodicWorkRequest` duplication/reset**: Calling `WorkManager.enqueue()` in `Application.onCreate()` spawns duplicate periodic workers or resets the 15-minute timer on every launch; use `enqueueUniquePeriodicWork(name, ExistingPeriodicWorkPolicy.KEEP, request)`.
- **[WorkManager permanent sync drop on 5xx/429]**: - **WorkManager permanent sync drop on 5xx/429**: Returning `Result.failure()` on transient HTTP 5xx, 429, or `SocketTimeoutException` permanently halts the work chain and drops user mutations; return `Result.failure()` only for deterministic 4xx errors and `Result.retry()` for transient failures.
- Periodically call `WorkManager.getInstance(context).pruneWork()` in long-lived apps that enqueue frequent one-time or unique work requests.
- **[WorkManager `REPLACE` in-flight data drop]**: - **WorkManager `REPLACE` in-flight data drop**: Using `ExistingWorkPolicy.REPLACE` on `enqueueUniqueWork()` for rapid user actions aborts an in-flight upload/sync mid-way; use `ExistingWorkPolicy.APPEND_OR_REPLACE` or `KEEP`.
- Return `ListenableWorker.Result.retry()` (rather than `Result.failure()`) on transient network or IO errors so WorkManager schedules retries using `setBackoffCriteria()`.
- Never combine `setExpedited()` with `Constraints.Builder().setRequiresCharging(true)` or `setRequiresDeviceIdle(true)` on a `WorkRequest.Builder`.
- **[WorkManager onStopped]**: Worker threads keep running after OS cancellation -> Periodically check isStopped() or respect Coroutine cancellation
- **[WorkManager REPLACE]**: REPLACE policy cancels currently running workers immediately -> Use KEEP or APPEND if current work must finish
- **[WorkManager `UNMETERED` cellular starvation]**: - **WorkManager `UNMETERED` cellular starvation**: Requiring `NetworkType.UNMETERED` for critical syncs starves cellular-only users for days/weeks; default to `NetworkType.CONNECTED` for text/JSON syncs and reserve `UNMETERED` for large media with a user override.
- **[Workmanager Work Query Spec Filter Hazard]**: Improper handling of workmanager-work-query-spec-filter configuration without defensive exception handling leads to runtime crashes or resource leaks. -> Implement robust validation and lifecycle management for workmanager-work-query-spec-filter.
- Long-running read transactions on SQLite databases in WAL mode prevent checkpoint truncation, causing the -wal journal file to grow indefinitely -> Keep read transactions short and explicit, or configure WAL checkpoints.
- Executing complex SQLite table alterations in Room migrations without disabling foreign key checks (`PRAGMA foreign_keys=OFF`) causes constraint violation crashes -> Wrap migration steps in explicit pragma toggles.
- Enqueuing unique work using ExistingWorkPolicy.KEEP ignores the new work request if an existing uncompleted chain has the same name. Fix: Use ExistingWorkPolicy.REPLACE or APPEND if the new work parameters must supersede the currently executing task.

