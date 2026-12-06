---
id: technology/software/backend/microservices-and-queues
pillar: technology
subdomain: software
tags: [queues, kafka, idempotency, sagas, backpressure]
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

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
