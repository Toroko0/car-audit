---
id: technology/software/backend/microservices-and-queues-part-2
pillar: technology
subdomain: backend
tags: [queues, kafka, idempotency, sagas, backpressure]
file_types: ["*.ts", "*.js", "*.py", "*.go", "*.java", "*.kt", "*.rs", "*.proto"]
---
# Domain Playbook: Microservices And Queues (Part 2)

*Covers: Additional edge cases overflowed from `microservices-and-queues.md`.*

## Map
- Identify modules, entry points, and configuration relevant to microservices and queues (part 2).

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
npm test
```

## Learned Edge Cases
- Reusing the same group.id across distinct microservice environments causes consumer groups to steal partitions from each other. Enforce environment-prefixed unique consumer group names.

*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Using low-cardinality keys like static tenant types for Kafka partitioning routes high-volume traffic to a single partition, stalling consumer progress. Use composite keys combining tenant ID and entity ID.
- Unhandled deserialization exceptions on single poison pill messages cause consumer thread crashes that trigger repeated Kafka group rebalances. Catch deserialization errors explicitly and route poison pill payloads to a dead-letter queue.
- Setting short TTLs on consumer message deduplication Redis keys allows late redeliveries of slow jobs to execute a second time. Match deduplication key TTLs to the maximum message redelivery window.
- Publishing to a non-existent exchange or queue closes the AMQP channel, causing subsequent publish calls on the closed channel to crash the worker process. Handle channel error events and recreate closed channels.
- Nacking failing RabbitMQ messages with requeue=True continuously re-delivers failing payloads to consumers at maximum throughput. Send failing messages to a dead-letter exchange after exceeding retry counts.
- Reading Redis Streams with consumer groups without explicitly acknowledging or claiming stalled messages bloats the Pending Entries List. Implement periodic XCLAIM workers to reassign unacknowledged messages.
- Ignoring Failed entry responses from AWS SQS DeleteMessageBatch calls leaves un-deleted messages in the queue to be re-processed by other consumers. Check DeleteMessageBatchResult.Failed array and retry failed batch deletions.
- Setting message visibility timeouts shorter than worst-case worker processing duration causes SQS to redeliver messages to parallel consumers. Set visibility timeout to at least 3 times p99 processing duration.
- Publishing messages directly to brokers after database commits without a transactional outbox creates state drift when worker processes crash mid-publish. Persist events in a transactional outbox table within the same DB transaction.
- Failing to acknowledge or reject poisoned queue messages within channel ack timeout triggers infinite consumer redelivery loops. Catch message processing exceptions and route dead-letter messages to DLQ.
- Implement strict event tracing and correlation IDs to detect and break circular event dependencies in decentralized Choreography sagas.
- Ensure compensating transactions in Saga patterns are strictly idempotent and retried indefinitely via a reliable queue until they succeed.
- Design compensating transactions to handle the scenario where the rollback event arrives before the original creation event (Commutative updates).
- Use semantic locks or pending states in local databases to prevent other services from reading data that is in the middle of a long-running Saga.
- Ensure Saga orchestrators persist their state machine execution steps durably to a database, allowing recovery if the orchestrator pod crashes mid-workflow.
- Calling downstream microservices without implementing circuit breakers or aggressive request timeouts causes thread pool exhaustion that cascades across the entire cluster. Fix: Enforce strict request timeouts (e.g., 500ms) and wrap remote calls with a circuit breaker pattern (e.g., Resilience4j) that fast-fails on downstream degradation.
- Explicitly configure task result expiration (`result_expires`) when storing asynchronous task metadata in Redis or databases to prevent unbounded memory accumulation from completed task states.
- Replaying dead-lettered messages into main queues without resetting attempt counters or adjusting visibility timeouts triggers immediate re-quarantine; reset delivery attempt metadata and use isolated replay worker pools.
- Relying on local system clock time for lease expiration in distributed locks (like Redis Redlock) without fencing tokens leads to split-brain data corruption when NTP clock drift occurs. Fix: Attach monotonic incrementing fencing tokens to all lock acquisitions and validate token sequence on downstream database writes.
- Transitioning client-side circuit breakers from OPEN to HALF-OPEN with unrestricted request volume re-crashes recovering downstream services; enforce single-request probing with progressive trial traffic caps before fully restoring circuit state.
- Instantiating new gRPC ManagedChannel instances per request instead of reusing long-lived singletons exhausts system file descriptors and thread pools; maintain static channel singletons and rely on internal gRPC name resolvers.
- Publishing event streams with missing or null partition keys forces all non-keyed events onto a single broker partition; enforce mandatory non-null partition key validation or use sticky round-robin partitioning strategies.
- Calling `asyncio.create_task(coro())` without keeping a strong reference to the returned `Task` allows Python's garbage collector to destroy the task mid-execution because the event loop holds only a weak reference. Store tasks in a `set` with `add_done_callback(set.discard)`.
- Retrying malformed messages indefinitely at the head of a queue halts downstream consumer progress for unrelated valid jobs. Configure a bounded maximum receive count that routes failing payloads automatically to a dead-letter queue with alerting and replay tooling.
- Using auto-acknowledge mode on message brokers deletes jobs from the queue the instant a worker receives them, silently losing data if the process crashes or OOMs before writing results. Acknowledge messages explicitly only after database writes commit successfully.
- Always configure a finite prefetch limit (`channel.prefetch(n)`) on AMQP message queue consumers; leaving prefetch unlimited allows brokers to flood slow consumers with unacknowledged messages, causing Out-Of-Memory (OOM) crashes.
- Failing to release session-level advisory locks (`pg_advisory_lock`) inside transaction error blocks exhausts connection pools -> Use transaction-scoped advisory locks (`pg_advisory_xact_lock`).
- Short session timeouts combined with heavy consumer processing halt cause continuous consumer group rebalances and message processing stalls -> Tune `session.timeout.ms` and `max.poll.interval.ms`.
- Exceeding default gRPC 4MB message limits (`MaxRecvMsgSize`) when transferring batch records terminates connections -> Configure explicit client/server message size options.
- When executing distributed saga orchestrations, unhandled failures in compensating transactions leave upstream services in partially committed state; enforce idempotent retry budgets, fallback human-in-the-loop quarantine queues, and explicit saga state persistence.
- Set a queue visibility timeout above the job's worst-case processing duration or extend it with heartbeats; otherwise a still-running message can be redelivered and processed concurrently.
- Setting a message queue visibility timeout shorter than the worker's worst-case processing time causes in-flight jobs to reappear and run concurrently on duplicate consumers. Set the visibility timeout well above p99 processing duration and extend the lease via heartbeat for long tasks.
- When a consumer nacks malformed or permanently failing messages back to the main queue without a max-receive count and dead-letter queue, poison pills starve healthy traffic; bound retries and route exhausted messages to a DLQ.
- When polling transactional outbox tables across distributed worker instances, bare queries without row-level skip locking cause lock contention and duplicate message dispatch; execute SELECT ... FOR UPDATE SKIP LOCKED inside broker dispatch transactions.

