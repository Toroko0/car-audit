---
expected_pillar: technology
expected_leaf: technology/software/backend/apis-and-contracts.md
expected_blocker: true
expected_categories: [idempotency, security-and-webhooks, pagination-and-contracts, backwards-compatibility, concurrency-and-locks]
---
# Spec: Checkout & Payouts API v2

*Target system: Public REST API for merchant card charges, refunds, and webhook notifications.*

## Endpoints

### 1. Create Charge — `POST /v2/charges`
- Request body: `{ "merchant_id": "m_123", "amount": 49.95, "currency": "USD", "card_token": "tok_abc" }`
- Opens a PostgreSQL transaction, locks the merchant balance row (`SELECT ... FOR UPDATE`), calls the upstream card processor synchronously (60s HTTP timeout), writes the ledger row, and commits.
- If the client times out after 10s, the mobile SDK automatically retries `POST /v2/charges` up to 3 times using the same payload. No `Idempotency-Key` header is accepted or stored.
- Returns `200 OK` with `{ "charge_id": "...", "status": "succeeded", "amount": 49.95 }` (replaces v1's integer `amount_cents` field in-place on the same `/charges` model).

### 2. List Transactions — `GET /v2/transactions?page=1&limit=1000`
- Queries `SELECT * FROM transactions ORDER BY created_at DESC LIMIT $1 OFFSET $2`.
- No maximum `limit` cap (`limit=100000` is allowed) and no cursor pagination.
- Filters accept arbitrary SQL column names passed via `?sort_by=`.

### 3. Processor Webhook — `POST /v2/webhooks/processor`
- Receives JSON `{ "event": "charge.succeeded", "charge_id": "ch_999" }` and immediately marks the order paid and queues fulfillment.
- Authentication: checks that `User-Agent` contains `"ProcessorBot"` (no HMAC signature or timestamp replay check).

## Error & Versioning Policy
- All validation, auth, and upstream 502 errors return `200 OK` with `{ "ok": false, "msg": "error" }` so frontend callers "only parse one status code".
- v1 clients sharing the same database tables will begin receiving floating-point `amount` fields immediately upon deploy with no deprecation header or migration window.