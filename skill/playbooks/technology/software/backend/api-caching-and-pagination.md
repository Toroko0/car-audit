---
id: technology/software/backend/api-caching-and-pagination
pillar: technology
subdomain: backend
tags: ["backend", "api", "caching", "pagination", "http"]
file_types: ["*.ts", "*.js", "*.py", "*.go"]
---
# Domain Playbook: API Caching, Pagination & Contracts

*Covers: HTTP caching (`ETag`/`Vary`/`Cache-Control`), cursor vs offset pagination, rate limiting, and webhooks.*

## Map
- Inventory list endpoints, cache headers, rate-limit keys, and outbound webhook handlers.

## Simulate
- Simulate concurrent inserts during pagination, cache misses under load, and replayed webhooks.

## Typical Failures
| Failure Mode | Signal | Impact |
| :--- | :--- | :--- |
| Offset drift on live writes | `OFFSET`/`LIMIT` on active table | Skipped or duplicate rows |
| Missing `Vary` header | Public cache serves wrong tenant | Cross-tenant data leak |

## Edge Cases
- Check `If-Match`/`ETag` optimistic locking and weak vs strong ETag semantics.

## Personas
- **API Consumer**: Experiences missing items while paging and surprise 429/304 responses.

## Line-Level & Implementation Checks
- Verify cursor tokens are opaque and signed, and `Cache-Control: private` is set on authed routes.

## Verification Commands
```bash
npm test
```
## Learned Edge Cases
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- Killing Celery worker processes with SIGKILL while tasks are executing drops acknowledgment, causing message redelivery and duplicate side effects -> Enable `task_acks_late` and ensure idempotency.
- Returning a weak `ETag` (`W/"..."`) for endpoints supporting `Range` (`If-Range`) or optimistic concurrency (`If-Match`) causes strong comparison to fail, falling back to full `200 OK` downloads or `412 Precondition Failed`. Emit strong ETags for byte-exact resources.
- Deploying a new Kafka `group.id` with `auto.offset.reset=latest` silently skips all existing messages, while `earliest` replays the entire retained topic history. Set `auto.offset.reset` explicitly per consumer contract and test group migration.
- Comparing or subtracting a naive `datetime.utcnow()` object with a timezone-aware `datetime.now(timezone.utc)` raises `TypeError: can't compare offset-naive and offset-aware datetimes`. Use timezone-aware UTC datetimes everywhere (`datetime.now(timezone.utc)`).
- Limit or completely disable following HTTP redirects (301/302) when pushing webhooks to external endpoints to prevent SSRF and loops.
- Computing and returning an `ETag` header without checking the client's `If-None-Match` header still serializes and sends the full `200 OK` payload, wasting bandwidth. Compare `If-None-Match` against the current `ETag` and return `304 Not Modified` with an empty body on match.
- Acknowledge incoming webhooks with an HTTP 200 immediately, and process the actual payload asynchronously via a message queue.
- Executing non-idempotent compensating steps during distributed saga rollbacks causes duplicate refunds or state corruption when network retries occur. Ensure all compensating saga handlers are strictly idempotent.
- Treat webhook symmetric signing secrets with the same severity as database passwords; never commit them or expose them in client-side code.
- When a list API uses SQL OFFSET/LIMIT over a table receiving concurrent inserts or deletes, pages silently skip or duplicate items; use keyset cursor pagination over an indexed monotonic column.
- Relying on in-memory caches for event deduplication allows duplicate database inserts during worker process restarts or cache evictions. Enforce database-level unique constraints on message idempotency keys.
- Wrap outbound webhook and event notification queue workers in a circuit breaker with exponential backoff to prevent downstream subscriber outages from causing endless retry queues and resource starvation.
