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
- Replaying an API response purely by matching a client idempotency key without hashing the request body lets accidental key reuse return a stale success response for completely different payloads. Compare a canonical hash of the incoming request body against the stored key record and reject mismatches with 409 or 422.

*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Caching HTTP responses solely by Idempotency-Key header without hashing the request body and HTTP path permits clients to replay a cached 200 OK response against mutated payloads, executing fraudulent state modifications.
- Relying on in-memory caches for event deduplication allows duplicate database inserts during worker process restarts or cache evictions. Enforce database-level unique constraints on message idempotency keys.
- Executing non-idempotent compensating steps during distributed saga rollbacks causes duplicate refunds or state corruption when network retries occur. Ensure all compensating saga handlers are strictly idempotent.
- Implementing fixed-window or token-bucket rate limiters with separate GET and SET Redis commands creates a race window under high concurrency that allows clients to exceed burst quotas by orders of magnitude.
- Rate limit complex endpoints based on computational cost (e.g., query depth or CPU time) rather than flat request counts.
- Rely on the remote IP address provided directly by the trusted cloud load balancer, rather than blindly trusting the user-provided X-Forwarded-For header for rate limiting.
- Use a token bucket, leaky bucket, or sliding window algorithm instead of fixed window rate limiting to prevent traffic spikes exactly at the window reset boundary.
- Make each saga compensation action idempotent so broker retries cannot repeat side effects such as refunds or reservation releases.
- Acknowledge incoming webhooks with an HTTP 200 immediately, and process the actual payload asynchronously via a message queue.
- Ensure the webhook dispatcher honors DNS TTLs and re-resolves target domain names to handle customer infrastructure changes.
- Dispatching failed webhook retries using deterministic exponential backoff intervals synchronizes retry bursts across degraded client endpoints, triggering thundering herd failures on downstream receivers.
- Validating incoming webhook HMAC signature headers using standard string equality operators exposes timing side-channel leaks. Compare signature strings using constant-time string comparison methods.
- Send a lightweight event notification (e.g., entity ID and status) rather than embedding a 10MB document directly in the webhook payload.
- Do not assume webhooks arrive sequentially. Check current database state before transitioning (e.g., ignore creation if already cancelled).
- Limit or completely disable following HTTP redirects (301/302) when pushing webhooks to external endpoints to prevent SSRF and loops.
- Reject webhook payloads if their signed timestamp is more than 5 minutes old to strictly narrow the window for replay attacks.
- Verify the timestamp included in the webhook signature header and reject payloads older than a short tolerance window (e.g., 5 minutes).
- Treat webhook symmetric signing secrets with the same severity as database passwords; never commit them or expose them in client-side code.
- Hardcode the expected signature algorithm (e.g., HMAC-SHA256) in the verification logic; do not blindly trust the algorithm specified by the client header.
- Strictly validate outgoing webhook URLs against an allowlist and block resolution to internal IP ranges (e.g., 10.x.x.x, 169.254.x.x, localhost).
- Use the unique event ID provided by the payment gateway to enforce database-level idempotency on webhook handlers.
- Cryptographically verify webhook signatures using the provider secret before parsing the payload to prevent spoofed payments.
- Subscribing chat or webhook bots to channel message events without ignoring their own bot user ID lets status replies re-trigger command handlers indefinitely and exhaust API quotas. Filter out self-emitted events first and apply per-channel cooldown rate limits.
- Computing and returning an `ETag` header without checking the client's `If-None-Match` header still serializes and sends the full `200 OK` payload, wasting bandwidth. Compare `If-None-Match` against the current `ETag` and return `304 Not Modified` with an empty body on match.
- Returning a weak `ETag` (`W/"..."`) for endpoints supporting `Range` (`If-Range`) or optimistic concurrency (`If-Match`) causes strong comparison to fail, falling back to full `200 OK` downloads or `412 Precondition Failed`. Emit strong ETags for byte-exact resources.
- Setting idempotency key Redis TTL shorter than maximum message queue redelivery or retention windows causes duplicate execution when delayed messages arrive post-expiration; align deduplication TTL to exceed max redelivery delay and combine with persistent DB constraints.
- Storing idempotency keys without hashing and verifying the associated request payload allows clients to reuse keys for completely different requests, returning stale cached responses. Fix: Store the SHA-256 hash of the request body alongside the idempotency key and reject requests if the key matches but the payload hash differs.
- Deploying a new Kafka `group.id` with `auto.offset.reset=latest` silently skips all existing messages, while `earliest` replays the entire retained topic history. Set `auto.offset.reset` explicitly per consumer contract and test group migration.
- Encrypt or securely hash pagination cursors rather than returning raw sequential database IDs to prevent attackers from scraping unlisted records via cursor prediction.
- Comparing or subtracting a naive `datetime.utcnow()` object with a timezone-aware `datetime.now(timezone.utc)` raises `TypeError: can't compare offset-naive and offset-aware datetimes`. Use timezone-aware UTC datetimes everywhere (`datetime.now(timezone.utc)`).
- Killing Celery worker processes with SIGKILL while tasks are executing drops acknowledgment, causing message redelivery and duplicate side effects -> Enable `task_acks_late` and ensure idempotency.
- When a list API uses SQL OFFSET/LIMIT over a table receiving concurrent inserts or deletes, pages silently skip or duplicate items; use keyset cursor pagination over an indexed monotonic column.
- Verifying only the HMAC signature of incoming webhooks without checking a signed timestamp window lets attackers replay captured valid payloads indefinitely. Include the timestamp in the signed payload and reject deliveries older than a short tolerance such as five minutes.
- Wrap outbound webhook and event notification queue workers in a circuit breaker with exponential backoff to prevent downstream subscriber outages from causing endless retry queues and resource starvation.
- Compute webhook HMAC signatures over the original request-body bytes before JSON parsing; parsing and re-serializing can change whitespace or key order and invalidate an otherwise correct signature.
- Sorting keyset cursors solely by a timestamp or score drops or repeats records when ties fall across page boundaries. Include a unique primary key as the final sort tiebreaker in both ORDER BY and cursor tokens.
- Paginating records ordered only by a non-unique created_at timestamp skips or duplicates rows whenever multiple records share identical timestamps across page boundaries; append a unique primary-key tiebreaker to every sort clause and cursor.
- Paginating mutable feeds with LIMIT and OFFSET causes clients to skip newly inserted items or revisit shifted rows whenever rows arrive between page requests. Use deterministic cursor-based keyset pagination anchored on a unique sortable tuple such as created_at and id.

