# Overlay: Reliability

*Cross-cutting risk overlay — budget-ranked alongside matched primary rules (up to 4 overlays).*

## Triggers
`timeout`, `retry`, `backoff`, `jitter`, `circuit breaker`, `queue`, `worker`, `pagination`, `limit`, `offset`, `memory`, `oom`, `leak`, `stream`, `shutdown`, `sigterm`, `rate limit`, `cost`, `finops`, `quota`, `concurrency`.

## Adversarial Checks
1. **Missing Timeouts, Bounded Retries & Jitter:** Require explicit connect/read timeouts on every HTTP, DB, and RPC call; cap retry attempts, restrict retries to idempotent calls, and add exponential backoff + jitter to prevent retry storms.
2. **Unbounded Queries, Pagination & Memory:** Flag missing max page-size caps, deep `OFFSET` scans, whole-file/table loads in RAM, and uncleaned listeners/observers that OOM under 10x traffic.
3. **Missing Circuit Breakers & Backpressure:** Verify failing dependencies trip circuit breakers or shed load via bounded queues + dead-letter queues instead of exhausting worker threads or DB connection pools.
4. **Graceful Shutdown & Drain:** Confirm `SIGTERM` stops new ingress, drains in-flight requests/jobs within the grace period, and flushes/closes DB and socket pools cleanly without corrupting state.
5. **FinOps & Cost Runaway Traps:** Check for unthrottled LLM/API call loops, recursive webhooks/serverless triggers, unbounded autoscaling, or user-triggered full-table scans that spike cloud spend.
6. **Verify & Guard Check:** Confirm SDK defaults, reverse-proxy limits, or DB statement timeouts do not already cap the path, then trace a 30s upstream stall, oversized list request, and mid-request `SIGTERM` (`OBSERVED`/`INFERRED`).
