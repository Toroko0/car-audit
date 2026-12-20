---
id: technology/software/backend/microservices-and-queues
pillar: technology
subdomain: software
tags: [queues, kafka, idempotency, sagas, backpressure]
file_types: ["*.ts", "*.js", "*.py", "*.go", "*.java", "*.kt", "*.rs", "*.proto"]
---
# Domain Playbook: Microservices & Queues

*Covers: Message brokers (Kafka, SQS, RabbitMQ, Redis Streams), async workers, distributed sagas, outbox pattern, retries, and dead-letter queues.*

## Map
- **Topology**: Producers -> transactional outbox / broker topic -> consumer groups -> downstream side effects -> DLQ & replay path.
- **Delivery guarantee**: At-most-once, at-least-once (standard), or transactional; never assume exactly-once across external HTTP/DB boundaries.
- **Ordering unit**: Partition/shard key (e.g., `tenant_id` or `order_id`) vs global ordering bottlenecks.
- **Saga / compensation flow**: Step N failure triggers explicit compensating actions for steps `N-1..1`, never implicit rollback.
- **Capacity & lag plane**: Producer ingress rate, consumer throughput, visibility timeout, and max retry budget before DLQ quarantine.

## Simulate
- **Dual-write atomicity check**: Trace DB commit + message publish; if process crashes between them, does an Outbox table + poller/CDC guarantee eventual publish?
- **Poison-pill replay trace**: Inject one malformed message into a 10-message batch; verify batch partial failure reporting (`batchItemFailures`) so 9 healthy messages commit instead of infinite loop.
- **Visibility timeout vs p99 runtime**: Ensure `visibility_timeout >= 3 * p99_processing_time` (e.g., `p99 = 20s` -> `visibility_timeout >= 60s`) or explicit heartbeat extension; otherwise duplicate workers process the same job concurrently.
- **Retry storm math**: With `10,000` queued jobs and a failing dependency, fixed `1s` retries generate `10,000 req/s` DDoS on recovery; require exponential backoff + full jitter (`min(cap, base * 2^attempt) * rand(0,1)`) + max attempts (`3-8`).
- **Lag & drain calculation**: At peak `500 msg/s` ingress and `100 msg/s` consumer rate over a `10 min` spike, backlog grows by `240,000` messages; verify autoscaling ceiling and memory/disk retention (`>= 72h`) handle drain time (`40 min` at `100 msg/s`).

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Dual-write without outbox | Process OOMs after DB commit before broker `ack` | Permanent state drift: DB updated, downstream event never sent |
| Non-idempotent consumer | Broker redelivers message after rebalance/timeout | Duplicate emails, double ledger entries, corrupted counters |
| Poison message blocks partition | Uncaught deserialization error retries forever | Consumer lag climbs to infinity; healthy tenants starve |
| Tight retry loop without jitter | Downstream outage recovers | Thundering herd immediately re-crashes recovering dependency |
| Unbounded in-memory prefetch | Worker pulls 5,000 jobs at once before processing | OOM kill drops in-flight acks and forces mass redelivery |
| Missing DLQ replay tooling | Dead-letter queue accumulates 50k failed events | Silent data loss because operators cannot inspect or safely replay |
| Distributed monolith chains | Service A -> sync RPC B -> sync RPC C -> D | Availability multiplies (`0.99^4 = 96%`), cascading timeouts |

## Edge Cases
- **Out-of-order delivery across retries**: Message v1 fails and retries after v2 succeeds; guard state updates with monotonic `version` / `updated_at` check (`WHERE version < :msg_version`).
- **Hot-partition skew**: Keying by `country` or `null` routes 80% of traffic to one Kafka partition; use compound shard keys (`tenant_id:bucket`) when strict global per-tenant order isn't needed.
- **Consumer rebalance mid-batch**: Graceful `SIGTERM` must stop polling, flush/commit processed offsets within `terminationGracePeriodSeconds`, and close connections cleanly.
- **Schema evolution in queues**: Producers deploying new fields/types before consumers upgrade break strict deserializers; enforce backward/forward schema registry compatibility.
- **Clock skew in TTL/delay queues**: Rely on broker-monotonic delivery timers rather than producer wall-clock timestamps.

## Personas
- **At-Least-Once Broker**: Redelivers an already-processed message 12 hours later after a network partition heals.
- **Poison-Pill Payload**: Contains `null` in a newly required field or invalid UTF-8 and crashes every consumer pod that touches it.
- **Noisy-Neighbor Tenant**: Dumps `200,000` bulk import events in 10 seconds, starving single-event interactive jobs in a shared FIFO queue.
- **Split-Second Crash**: Kills the producer process 2 milliseconds after `COMMIT` and before `broker.publish()` returns.

## Line-Level & Implementation Checks
- **Transactional outbox & idempotency**: Verify state-changing handlers write DB rows and outbox events in the same transaction, and consumers deduplicate via `INSERT ... ON CONFLICT DO NOTHING` or monotonic `version < msg_version`.
- **Partial batch failure & DLQ routing**: Check SQS/Kafka batch consumers catch per-record errors and return `batchItemFailures` (or route poison pills to DLQ after `max_attempts`) rather than failing the whole batch.
- **Graceful `SIGTERM` drain**: Confirm worker loops listen for `SIGTERM`, stop polling new messages, await in-flight handlers within `terminationGracePeriodSeconds`, and close broker/DB connections.
- **Bounded prefetch & backoff jitter**: Verify consumer `prefetch_count` / `MaxNumberOfMessages` is bounded and retries use `min(cap, base * 2^attempt) * random()`.

## Verification Commands
- `go test ./...` / `pytest -q tests/workers/` / `npm test` — runs idempotent-consumer, poison-pill batch, and outbox-atomicity tests.
- `buf lint` / `buf breaking` — validates Protobuf message schema compatibility across producers and consumers.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Async Consumer Unbounded Channel Buffer OOM Crash**: Consuming broker messages into unbounded internal memory channels without applying backpressure causes worker OOM crashes; enforce bounded internal channel capacity and pause broker ingestion when internal buffers reach high watermarks.
- **Async Message Queue W3C Trace Context Propagation Loss**: Publishing asynchronous queue messages without explicitly serializing W3C trace context headers breaks distributed trace correlation; inject telemetry headers into broker metadata and extract them in consumer context initialization.
- **2PC Coordinator Crash**: Avoid Two-Phase Commit (2PC) over synchronous networks; if the coordinator crashes after the prepare phase, participating databases are locked indefinitely.
- **Bound AMQP Consumer Prefetch**: Set a bounded AMQP consumer prefetch count matched to worker concurrency; an unlimited prefetch can push the full backlog into one consumer's memory.
- **Circuit Breakers Need a Half-Open Recovery Probe**: After a cooldown, transition an open circuit breaker to half-open and allow bounded probes; close it only after successful probes so a recovered dependency can become reachable without an operator restart.
- **Service Mesh Routing Loop**: Use trace headers or hop-count limits in service meshes to detect and break infinite routing loops caused by misconfigured ingress rules.
- **Stale Endpoint Cache**: Implement active health checking and low TTLs in service discovery client caches to prevent routing traffic to dead, terminated instances.
- **Thundering Registration**: Introduce random jitter when services register with the discovery server upon startup to prevent DDoS-ing the registry during massive cluster reboots.
- **Unbounded Message Prefetch**: Set a sensible prefetch count on message consumers to prevent a single slow worker from hoarding thousands of unacknowledged messages.
- **Infinite DLQ Redrive**: Implement a maximum receive count and ensure redrive scripts do not unconditionally push poison pills back into the main queue.
- **Out of Order Webhooks**: Implement state machines or version vectors to reject older payload versions if a newer payload has already been processed.
- **Consumer Group Rebalance Storm**: Tune session timeouts and heartbeat intervals in message brokers to prevent frequent consumer rebalancing under heavy CPU load.
- Use a centralized schema registry (e.g., Avro, Protobuf) for event streams to prevent producers from silently breaking consumer parsing logic.
- Use crypto-shredding (encrypting PII and throwing away the key) for event-sourced systems to comply with GDPR Right to be Forgotten without altering immutable event logs.
- Never alter or delete historical events. Use upcasters in the read model to gracefully transform legacy event payloads into the current schema format.
- Implement periodic state snapshots for event-sourced aggregates to prevent extremely long replay times when loading entities with thousands of events.
- Configure log compaction retention limits so that slow consumers have enough time to read tombstone (delete) messages before they are purged.
- Configure keepalive pings and connection backoff settings on gRPC channels to handle L4 load balancer silent connection drops.
- Map internal domain exceptions to standard gRPC status codes (e.g., NOT_FOUND, ALREADY_EXISTS) rather than throwing generic UNKNOWN errors.
- Ensure authentication interceptors apply to all gRPC methods globally, or strictly maintain a whitelist of public endpoints to prevent silent bypasses.
- Use L7 (Application Layer) load balancing or client-side load balancing for gRPC traffic. L4 balancers will route all multiplexed HTTP/2 traffic from one client to a single pod.
- Use asynchronous logging inside gRPC interceptors to prevent I/O blocking from degrading the throughput of the main gRPC server threads.
- Strip sensitive internal headers (like `x-internal-user-id`) from external incoming gRPC metadata before forwarding requests to backend services.
- Explicitly increase the MaxReceiveMessageSize on gRPC clients and servers if transferring large payloads, or use chunked streaming.
- Only enable gRPC request hedging (sending duplicate requests to different backends) for strictly idempotent operations to reduce tail latency.
- Always ensure both the client and server explicitly close bidirectional or server-side gRPC streams to free up HTTP/2 connections.
- Store large payload data in a database or object storage and pass only the reference ID in the job queue message.
- Segregate fast, latency-sensitive background jobs into a high-priority queue away from slow, long-running batch jobs.
- Alert on Kafka consumer lag (offset difference) rather than just CPU/Memory, to detect when workers are silently failing to keep up.
- Ensure Kafka consumer business logic is completely idempotent, as network partitions will cause duplicate message deliveries.
- Enable `enable.idempotence=true` on Kafka producers to prevent message duplication when network retries occur.
- Set `linger.ms` to a small value (e.g., 5-10ms) to allow Kafka producers to batch messages, significantly increasing throughput and reducing broker CPU load.
- Configure `max.block.ms` on Kafka producers and decouple event publishing from synchronous HTTP paths to prevent broker outages from freezing the web server.
- Consumer applications must explicitly handle null payloads (tombstones) in compacted topics to correctly process deletions.
- Propagate correlation IDs through all downstream HTTP/gRPC calls and message queues for unified log tracing.
- Respect DNS TTLs in application-level connection pools and force re-resolution if connections repeatedly fail.
- Always propagate context deadlines across gRPC boundaries to prevent hanging routines when downstream services stall.
- Add jitter to exponential backoff algorithms to prevent synchronized retry storms that effectively DDoS downstream dependencies.
- Configure high-priority alerting on the Dead Letter Queue depth metric (DLQ > 0) to detect unhandled poison pills immediately.
- Set Dead Letter Queue (DLQ) retention periods significantly longer (e.g., 14 days) than primary queues to allow time for manual triage and redrive.
- Keep the maximum receive count (retries) relatively low (e.g., 3-5) before moving a message to the DLQ to prevent blocking the queue with poison pills.
- Publishing domain events to message brokers outside database transactions causes event loss on commit failure -> Save outbound events to outbox table inside same database transaction as domain entities.
- Closing RabbitMQ channels before acknowledging processed messages triggers unacked message requeue loops -> Acknowledge message delivery strictly before closing consumer AMQP channels.
- Processing queue messages longer than the visibility timeout causes duplicate consumer execution -> Extend message visibility timeout dynamically or heartbeat during long running operations.
- Propagate trace or correlation context through message headers as well as downstream HTTP and RPC calls; otherwise a request trace ends at the asynchronous queue boundary.
- Extract idempotency keys from message headers and deduplicate at the database level before side-effects.
- Ensure deserialization failures in consumers instantly route the message to a Dead Letter Queue (DLQ). Avoid endless requeuing loops.
- Allowing unrestricted trial traffic when a circuit breaker enters the half-open state overloads recovering microservices and triggers immediate trips back to open. Limit half-open trial requests to 1% of traffic.
- Routing failed messages to Dead-Letter Queues without setting up queue length alert thresholds or message retention policies causes dead-lettered events to be silently purged. Set up alerts on DLQ queue length metrics.
- Using round_robin gRPC client load balancing without DNS resolution caching creates rapid subchannel reconnect churn when backend pods scale up or down. Configure DNS resolver backoff and subchannel connection pooling limits.

