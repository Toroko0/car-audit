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
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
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
