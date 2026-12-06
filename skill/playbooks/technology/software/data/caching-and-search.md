---
id: technology/software/data/caching-and-search
pillar: technology
subdomain: software
tags: [redis, caching, elasticsearch, search, invalidation]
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

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
