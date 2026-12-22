---
id: technology/software/data/caching-and-search
pillar: technology
subdomain: software
tags: [redis, caching, elasticsearch, search, invalidation]
file_types: ["*.ts", "*.js", "*.py", "*.go", "*.java", "*.kt", "*.json", "*.yaml"]
---
# Domain Playbook: Caching & Search

*Covers: Redis/Memcached/CDN caching strategies, stampede protection, cache invalidation, and full-text or vector search index synchronization.*

## Map
- **Cache topology**: Browser/CDN -> app local L1 -> shared Redis L2 -> origin DB/search engine.
- **Consistency contract**: Max acceptable staleness (`TTL`), explicit invalidation triggers (`on-write` / CDC), and negative-cache policy (`404` caching).
- **Search indexing pipeline**: Primary DB write -> outbox/CDC event -> document transform -> bulk upsert/delete in Elasticsearch/OpenSearch/pgvector.
- **Memory & eviction policy**: `maxmemory`, eviction algorithm (`allkeys-lru` vs `volatile-ttl`), and key-prefix namespace isolation.
- **Failure fallback**: Circuit-breaker behavior when Redis or search cluster times out (degrade gracefully vs fail closed for auth/rate-limits).

## Simulate
- **Cache stampede / thundering herd math**: A hot key (`TTL = 60s`) serving `5,000 req/s` expires; if 500 concurrent requests miss in `100ms`, all 500 hit the DB simultaneously. Verify singleflight / request coalescing, probabilistic early expiration, or stale-while-revalidate.
- **Cold-cache / eviction simulation**: Flush Redis completely (`FLUSHALL`) under peak read traffic; measure origin DB CPU/connection spike and confirm app gracefully degrades without cascading 503s.
- **Dual-write search drift trace**: Update a product's price/visibility in DB while search index write fails or lags; verify CDC/outbox reconciliation re-syncs the document and permission filters (`tenant_id` / `is_public`) are enforced at query time.
- **Big-key & serialization sizing**: Inspect largest cached values (`MEMORY USAGE` / payload bytes); flag keys `> 100 KB` (causes Redis single-thread latency spikes) or `KEYS *` scans in production code.
- **Cache key collision check**: Inspect key format (`v{schema}:{tenant_id}:{entity}:{id}:{locale}`) — omitting `tenant_id`, `locale`, `currency`, or schema version causes cross-user data leaks or deserialization crashes on deploy.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Cache key omits `tenant_id` / `user_id` | Shared endpoint cached by resource/route only | Cross-tenant PII or private dashboard leaked to wrong user |
| Synchronous `KEYS *` / `SMEMBERS` on huge key | Admin or cleanup script runs in prod | Blocks single-threaded Redis event loop for seconds -> total outage |
| No stampede lock on expensive query | Hot key expires at peak traffic | Hundreds of identical slow DB queries take down database |
| Caching `null`/errors with long TTL | Transient DB blip during cache miss | Legitimate items return "not found" for hours until TTL expires |
| Unversioned serialized objects in cache | Rolling deploy changes struct/class fields | Old/new pods crash deserializing each other's cached blobs |
| Search index lacks access-control filter | Search returns private/deleted doc IDs | Unauthorized snippets/counts leak via search results or facets |
| Treating cache as sole source of truth | `allkeys-lru` evicts session or rate-limit keys | Random user logouts, lost carts, or bypassed security limits |

## Edge Cases
- **Cache-aside stale race**: Thread A reads DB (`v1`), pauses; Thread B writes DB (`v2`) and deletes cache; Thread A wakes up and writes stale `v1` into cache. Use short TTLs, versioned keys, or delete-on-write + delayed double-delete.
- **CDN caching `Set-Cookie` or `Authorization` headers**: Misconfigured `Cache-Control: public` on authenticated endpoints caches User A's response at the edge for User B.
- **Search analyzer & tokenization traps**: Standard analyzer splits `SKU-123-AB` or emails unexpectedly; test exact-match keyword fields vs analyzed text fields and synonym/typo tolerances.
- **Bulk index refresh latency**: Newly created item isn't immediately visible in search (`refresh_interval = 1s..30s`); UI must either pass created record directly or avoid immediate search-read assertion.
- **Vector index filter selectivity**: Post-filtering top-K `k=10` vector results by `tenant_id` returns 0 hits when tenant owns `< 1%` of corpus; use pre-filtering or per-tenant partitions.

## Personas
- **Hot-Key Expiry Herd**: 2,000 concurrent users request the homepage config during the 50ms window after TTL=0.
- **Cross-Tenant Cache Probe**: Requests `/api/settings` immediately after Tenant A populated an improperly scoped cache key.
- **Stale Search Ghost**: Views a deleted or made-private document in search autocomplete 20 minutes after DB deletion.
- **Cold Redis Restart**: Wipes 100% of cached entries at peak Monday 09:00 traffic.

## Line-Level & Implementation Checks
- **Tenant & version key scoping**: Verify every Redis/Memcached key template includes `v{schema}:{tenant_id}:{entity}:{id}` (plus locale/currency if applicable) and never omits tenant isolation.
- **No blocking `KEYS *` or unbounded scans**: Grep for `KEYS`, `SMEMBERS`, or `HGETALL` on unbounded collections in runtime paths; require `SCAN` with `COUNT` or bounded sets.
- **Singleflight & error-TTL separation**: Confirm cache-miss loaders coalesce concurrent misses (`singleflight` / mutex) and never cache `null` or transient DB errors with long TTLs.
- **Pre-filtered search ACLs**: Verify Elasticsearch/OpenSearch/pgvector queries inject `tenant_id` / `acl` inside the `filter` / `WHERE` clause before `top_k` scoring.

## Verification Commands
- `rg -n "\\b(KEYS|FLUSHALL|FLUSHDB)\\b" src/ 2>/dev/null || true` — flags dangerous blocking Redis commands in application code.
- `pytest -q tests/cache/` / `npm test` / `go test ./...` — runs tenant-key isolation, stampede coalescing, and search-ACL tests.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Big Key Redis Latency**: Paginate or chunk large datasets instead of storing massive JSON blobs in a single cache key to avoid blocking the Redis event loop.
- **Thundering Herd on Boot**: Pre-warm critical caches during application startup or deployment phases before opening the load balancer health checks.
- **Dirty Reads on Eviction**: Configure application logic to treat a missing cache key as a MISS, not an authoritative NULL, to prevent falsely overwriting the database.
- **Missing Cache Rebuild Mutex**: Use a distributed lock to ensure only a single background thread rebuilds an expensive cache entry when it expires.
- **Missing Expiry Jitter**: Add random jitter (e.g., +/- 15%) to cache TTLs when bulk-loading data to prevent all keys from expiring and stampeding the database simultaneously.
- **Stale Read after Write**: Use write-through caching or emit cache invalidation events synchronously with database commits to avoid stale reads.
- **Out of Order Invalidation**: Use logical clocks, version numbers, or defer cache invalidations until strictly after the database transaction commits to prevent race conditions.
- **Hash Key Collision**: Separate cache namespaces explicitly using prefixes (e.g., `user:123` vs `org:123`) to prevent accidental key collisions across different entity types.
- **Local Cache Drift**: Use a distributed cache (e.g., Redis) or a pub/sub invalidation mechanism when running multiple instances to prevent local memory drift.
- **Redis Default OOM**: Configure Redis maxmemory-policy to allkeys-lru or volatile-lru for cache workloads to prevent OOM errors.
- **Probabilistic Early Expiration**: Use Probabilistic Early Expiration (XFetch algorithm) to proactively rebuild hot cache keys in the background before they actually expire.
- **Read Replica Staleness**: Do not rely on asynchronous cache replicas for immediate read-after-write consistency; read from the primary node for critical transactional flows.
- Use atomic increment operations or Lua scripts for caching counters instead of fetching, adding, and writing back locally.
- Ensure properly configured quorum sizes in cache clustering (e.g., Redis Sentinel) to prevent network partitions from creating two active primaries.
- Serve slightly stale cached data to users (Stale-While-Revalidate) if the backend database query times out during a cache rebuild.
- Implement probabilistic early expiration or mutex locks to prevent cache stampedes when hot keys expire.
- Always prefix cache keys with the tenant ID or user ID in multi-tenant systems to prevent accidental cross-account data leakage.
- Implement cache-aside mutex locks (dogpiling protection) so only the first request hitting a MISS initiates the expensive database query.
- Use search_after instead of from/size for deep pagination in Elasticsearch to prevent massive memory allocations.
- Keep Elasticsearch heap size under 32GB to maintain zero-based compressed oops and avoid massive stop-the-world garbage collection pauses.
- Disable dynamic mapping for arbitrary JSON payloads to prevent Elasticsearch clusters from crashing due to mapping explosions.
- Configure Append-Only File (AOF) rewrite policies carefully on slow storage to prevent massive I/O spikes from blocking main thread operations.
- Ensure Redis instances have at least 50% free RAM during heavy write workloads to prevent the OS from killing the process during a background RDB snapshot (BGSAVE).
- Use cluster-aware Redis clients that actively cache the cluster topology to avoid suffering MOVED redirect latency penalties on every request.
- Use Hash Tags (e.g., {user123}:profile) to ensure all keys involved in a multi-key operation or Lua script are hashed to the same Redis cluster slot.
- Monitor activedefrag and memory fragmentation ratios in Redis when frequently updating varying-sized strings.
- Distribute massive global sets across multiple keys or utilize client-side caching to prevent a single hot shard from bottlenecking the Redis cluster.
- Ensure Redis Lua scripts execute in under 1ms, as they block the entire single-threaded event loop for all other clients.
- Never mix persistent queues/sessions with volatile cache keys in the same Redis database if relying on LRU eviction policies, or the persistent data will be deleted.
- Do not use Redis Pub/Sub for critical events; it is fire-and-forget. Use Redis Streams or Kafka for guaranteed delivery.
- Atomically invalidate or update corresponding cache keys immediately following database mutations to prevent serving stale records to users.
- Enforce explicit index mapping schemas rather than dynamic detection to prevent type conflicts.
- Implement probabilistic early expiration or distributed locking when refreshing high-traffic cache keys.
- Atomically invalidate cache keys upon database mutations to prevent serving stale records.
- When preventing cache stampedes with distributed lock re-computation, setting mutex lock timeouts shorter than DB query execution time causes waiting threads to timeout and launch duplicate DB queries; extend lock TTLs beyond maximum query duration.
- Stale cache entries without time-to-live expiration cause data inconsistency; require explicit TTL invalidation hooks on write mutations.
- Ingesting unstructured JSON documents with arbitrary dynamic key names into Elasticsearch causes index mapping explosion. Disable dynamic mapping or set index.mapping.total_fields.limit bounds.
- Evicting popular cache keys without probabilistic early expiration or mutual exclusion locking triggers database thundering herd spikes. Implement probabilistic early expiration or mutex locks during cache re-computation.
- Enforce explicit index mapping schemas rather than relying on automatic dynamic field type detection to prevent silent type conflicts and search query failures.
- Serving gzip or brotli compressed responses without `Vary: Accept-Encoding` lets shared proxies and CDNs cache one encoding and serve it to clients expecting another. Always emit `Vary: Accept-Encoding` on content-negotiated responses.
- Implement probabilistic early expiration or distributed locking when refreshing high-traffic cache keys to prevent simultaneous cache stampede database overloads.
- Assigning an identical fixed TTL to hot cache keys without jitter or request coalescing (`singleflight`) causes all concurrent requests to miss simultaneously on expiration and overwhelm the database. Add random TTL jitter and coalesce concurrent misses.
- Executing `KEYS` on a production Redis instance blocks the single-threaded event loop for O(N) keyspace size, stalling all clients and triggering health-check timeouts. Use incremental `SCAN` cursor iteration instead.
- Running BullMQ, Celery, or Sidekiq on a Redis instance configured with `appendonly no` (RDB-only or no persistence) loses all queued jobs since the last snapshot on an unexpected restart. Enable `appendonly yes` with `appendfsync everysec` on queue Redis instances.
- Running Redis as a cache with the default `noeviction` policy causes all `SET` and `INCR` commands to fail with `OOM command not allowed` once `maxmemory` is reached. Configure `allkeys-lru` or `volatile-lru` for cache instances.
- Indexing mixed data types (string vs integer) into unconstrained Elasticsearch fields triggers dynamic mapping conflicts -> Explicitly define field mappings in index templates.
- When a heavily read cache key expires without jitter or single-flight coalescing, simultaneous misses overwhelm backend stores; add randomized TTL jitter and coalesce concurrent recomputations per key.
- Normalize and allowlist cache-key query parameters before storing responses inside shared HTTP or CDN caches. Letting arbitrary tracking parameters like utm tags create distinct keys collapses cache hit ratios and enables memory bloat.
- Protect hot expiring cache keys with request coalescing, staggered TTL jitter, or stale-while-revalidate serving. When a popular key expires cleanly under peak traffic, hundreds of concurrent misses hammer the origin database at once.
- Allowing a high-traffic cache entry to expire abruptly without single-flight request coalescing or stale-while-revalidate serving sends every concurrent miss directly to the origin database simultaneously. Use per-key coalescing locks and jittered TTLs to prevent cache stampedes.

