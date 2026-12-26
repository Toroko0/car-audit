# Overlay: Data Integrity

*Cross-cutting risk overlay — budget-ranked alongside matched primary rules (up to 4 overlays).*

## Triggers
`payment`, `charge`, `refund`, `payout`, `ledger`, `balance`, `invoice`, `currency`, `money`, `amount`, `decimal`, `transaction`, `lock`, `idempotency`, `retry`, `migration`, `cascade`, `delete`, `rollback`, `state`.

## Adversarial Checks
1. **Idempotency Keys on Mutating Requests:** Require client idempotency keys + unique DB constraints + stored response replay on charges, refunds, payouts, and non-idempotent POST/queue handlers so network retries never double-apply.
2. **Database Lock Held Across External I/O:** Flag row-level locks or open DB transactions wrapping outbound HTTP calls, payment gateways, or queues; commit a pending reservation state before calling slow external I/O.
3. **Atomicity & Partial Rollbacks:** Verify multi-table mutations (balance debit + ledger entry + outbox record) execute within one ACID transaction or idempotent saga with compensating rollback on mid-step failure.
4. **Float Money & Rounding Drift:** Reject IEEE-754 floating-point values or unscaled JSON decimals for currency, taxes, or split allocations; require integer minor units or fixed-point decimals with explicit remainder rules.
5. **Destructive Cascades & Breaking Schema Edits:** Audit cascading deletes, unscoped bulk updates/deletes, and destructive in-place column renames or type changes that break active readers, rollbacks, or backups.
6. **Verify & Guard Check:** Confirm DB constraints, ORM defaults, or upstream gateways do not already guarantee idempotency/atomicity, then trace concurrent replay and mid-flight failure after step 1 (`OBSERVED`/`INFERRED`).
