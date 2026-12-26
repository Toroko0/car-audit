# Overlay: Reliability

*Cross-cutting risk overlay — compose with 1 primary structural leaf (max 3 leaves per batch).*

## Triggers
`timeout`, `retry`, `backoff`, `jitter`, `circuit breaker`, `queue`, `worker`, `pagination`, `limit`, `offset`, `memory`, `oom`, `leak`, `stream`, `shutdown`, `sigterm`, `rate limit`, `cost`, `finops`, `quota`, `concurrency`.

## Adversarial Checks
1. **Missing Timeouts, Bounded Retries & Jitter:** Require explicit connect/read timeouts on every HTTP, DB, and RPC call; cap retry attempts, restrict retries to idempotent calls, and add exponential backoff + jitter to prevent retry storms.
2. **Unbounded Queries, Pagination & Memory:** Flag missing max `LIMIT` caps (`limit=100000`), deep `OFFSET` scans, whole-file/table loads in RAM, and uncleaned listeners/observers that OOM under 10x traffic.
3. **Missing Circuit Breakers & Backpressure:** Verify failing dependencies trip circuit breakers or shed load via bounded queues + dead-letter queues instead of exhausting worker threads or DB connection pools.
4. **Graceful Shutdown & Drain:** Confirm `SIGTERM` stops new ingress, drains in-flight requests/jobs within the grace period, and flushes/closes DB and socket pools cleanly without corrupting state.
5. **FinOps & Cost Runaway Traps:** Check for unthrottled LLM/API call loops, recursive webhooks/serverless triggers, unbounded autoscaling, or user-triggered full-table scans that spike cloud spend.
6. **Cache Stampede & Poison-Pill Loops:** Guard hot cache expiry against thundering herds (singleflight/jitter/stale-while-revalidate) and cap poison-pill queue redeliveries so malformed jobs route to a DLQ instead of looping forever.
7. **Verify:** Simulate a 30s upstream stall, a 100k-row list query, and mid-request `SIGTERM`; confirm bounded latency, capped memory, and clean drain (`INFERRED`/`OBSERVED`).
