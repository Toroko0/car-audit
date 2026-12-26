# Overlay: Data Integrity

*Cross-cutting risk overlay — compose with 1 primary structural leaf (max 3 leaves per batch).*

## Triggers
`payment`, `charge`, `refund`, `payout`, `ledger`, `balance`, `invoice`, `currency`, `money`, `amount`, `decimal`, `transaction`, `for update`, `lock`, `idempotency`, `retry`, `migration`, `cascade`, `delete`, `rollback`, `state`.

## Adversarial Checks
1. **Idempotency Keys on Mutating Requests:** Require client `Idempotency-Key` + unique DB constraint + stored response replay on charges, refunds, payouts, and non-idempotent POST/queue handlers so network retries never double-apply.
2. **Lock Held Across External I/O:** Flag `SELECT ... FOR UPDATE` or open DB transactions wrapping outbound HTTP calls, payment gateways, or queues; commit a pending reservation state before calling slow external I/O.
3. **Atomicity & Partial Rollbacks:** Verify multi-table mutations (balance debit + ledger entry + outbox record) execute within one ACID transaction or idempotent saga with compensating rollback on mid-step failure.
4. **Float Money & Rounding Drift:** Reject IEEE-754 floats (`float`/`double`/JSON decimal `49.95`) for currency, taxes, or split allocations; require integer minor units (`amount_cents`) or fixed-point decimals with remainder rules.
5. **Destructive Cascades & Breaking Schema Edits:** Audit `ON DELETE CASCADE`, unscoped bulk `UPDATE`/`DELETE`, and in-place field replacements (e.g., replacing `amount_cents` with `amount`) that corrupt active readers or backups.
6. **Clock/DST & Dual-Write Drift:** Use monotonic clocks for durations/lock leases (never wall-clock across DST/NTP jumps) and enforce transactional outbox or explicit invalidation when dual-writing DB + cache/search/queue.
7. **Verify:** Replay an identical mutation concurrently and inject a mid-flight failure after step 1; confirm single execution, conserved ledger totals, and zero orphan rows (`INFERRED`/`OBSERVED`).
