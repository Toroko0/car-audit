---
id: technology/software/backend/apis-and-contracts
pillar: technology
subdomain: software
tags: [rest-api, openapi, idempotency, versioning, webhooks]
file_types: ["*.ts", "*.js", "*.py", "*.go", "*.java", "*.kt", "*.rs", "*.yaml", "*.yml", "*.proto", "*.graphql"]
---
# Domain Playbook: APIs & Contracts

*Covers: HTTP/REST, GraphQL, and gRPC endpoint contracts, payload validation, pagination, rate limiting, idempotency, and webhook delivery.*

## Map
- **Contract boundary**: Request/response schemas, status codes, error envelopes, content negotiation, and nullable vs omitted field semantics.
- **State & side-effect lifecycle**: Auth check -> schema validation -> idempotency lookup -> DB transaction -> event/webhook emission -> response serialization.
- **Dependency surface**: Upstream callers (web, mobile, third-party), downstream gateways/proxies, and external partner APIs.
- **Evolution surface**: Backward compatibility rules (additive fields, enum handling, deprecation headers) across N and N-1 client versions.
- **Trust & abuse boundary**: Payload size caps, query depth/complexity limits, SSRF targets in callback URLs, and tenant scoping.

## Simulate
- **End-to-end transaction trace**: Walk one full happy-path write (`POST /v1/orders`) and one duplicate retry with the exact same `Idempotency-Key` and a mutated payload (`409` or `422` expected, never double-charge).
- **Live scratch vs static check**: Never accept "OpenAPI spec looks right" — verify schema validation against actual runtime serialization (e.g., `64-bit` integer IDs overflowing JS `Number.MAX_SAFE_INTEGER = 9007199254740991`, decimal money serialized as float instead of minor-unit integer or string).
- **Timeout & malformed dependency injection**: Set explicit connect (`<= 2s`) and read (`<= 5s`) timeouts; inject HTTP `502`, truncated JSON, and `429 Retry-After` from downstream dependencies to verify circuit-breaker and fallback behavior.
- **Pagination & drift math**: At `10,000` rows with concurrent inserts/deletes, offset pagination (`LIMIT 50 OFFSET 500`) drops or duplicates rows; verify cursor/keyset pagination `(created_at, id)` stability.
- **Payload & burst ceiling**: Check `max_body_bytes` (e.g., `<= 1 MB` JSON), GraphQL query depth (`<= 7`) and node cost caps, and rate-limit buckets per API key/IP (`429` with `Retry-After`).
- **Contract diff check**: Run OpenAPI/Protobuf breaking-change check (`oasdiff` / `buf breaking`) against `main` before approving schema edits.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Non-idempotent `POST` mutations | Mobile client retries after 3s timeout | Duplicate orders, double billing, or orphaned records |
| Offset pagination on live feeds | Concurrent inserts while user pages forward | Missing items or duplicate rows across page boundaries |
| Unbounded list endpoints | `?limit=999999` or missing default `limit` | Full-table scan, worker OOM, and connection pool exhaustion |
| Leaky internal error payloads | Unhandled exception returns stack trace / SQL | Leaks table names, library versions, and PII in `500` responses |
| Breaking enum/field changes | Renaming JSON field or adding required input | Silent deserialization crashes on un-updated mobile/SDK clients |
| Unverified webhook signatures | Attacker `POST`s spoofed event to webhook URL | Fraudulent state transitions (e.g., marking unpaid order settled) |
| Synchronous fan-out in request path | Endpoint calls 4 external services sequentially | Tail latency stacks (`4 x 3s = 12s`), gateway `504` timeouts |

## Edge Cases
- **Timezone & DST boundaries**: Naive timestamps without `Z`/offset misorder events during fall-back DST hours; require UTC RFC 3339 strings.
- **Idempotency key collision across endpoints**: Scoping keys solely by `key` instead of `(tenant_id, method, path, key)` causes cross-endpoint false hits.
- **Partial JSON & trailing bytes**: Strict content-type (`application/json`) and single-root-value parsing prevent smuggling via `text/plain` CORS bypasses.
- **Webhook out-of-order & replay**: Include event timestamp + monotonic version or fetch authoritative state via `GET` before applying state transitions; reject signatures older than `300s`.
- **Null vs undefined in `PATCH`**: JSON Merge Patch (`application/merge-patch+json`) treats `null` as delete; distinguish omitted keys from explicit `null` clears.

## Personas
- **Duplicate-Retry Mobile Client**: Drops connection mid-TLS-read on 3G and replays the exact `POST` 4 times over 60 seconds.
- **Stale N-2 SDK Consumer**: Sends legacy payload without new optional fields and crashes if response omits deprecated aliases or sends unexpected enum values.
- **Hostile Fuzzing Caller**: Sends `100 MB` nested JSON, negative `limit=-1`, `NaN` floats, Unicode null bytes, and `10,000` GraphQL aliases.
- **Slow Downstream Partner**: Holds TCP sockets open for `45s` before returning HTTP `200` with an HTML maintenance page instead of JSON.

## Line-Level & Implementation Checks
- **Silent parameter & field drops**: Verify request DTO/schema parsers do not silently ignore unknown fields or drop optional parameters (`PATCH` explicit `null` vs omitted `undefined`).
- **64-bit integer & decimal serialization**: Check IDs > `2^53 - 1` and money amounts serialize as `string` or minor-unit `int64`, never IEEE-754 `float`/`number`.
- **Timeout & connection pool bounds**: Confirm every outbound HTTP/gRPC client sets explicit connect (`<= 2s`) and read (`<= 5s`) timeouts and closes response bodies (`defer resp.Body.Close()` / `using`).
- **Idempotency key scoping**: Verify idempotency middleware keys on `(tenant_id, method, path, idempotency_key)` and compares request payload hash before returning cached `200`/`201`.

## Verification Commands
- `npx tsc --noEmit` / `mypy src/` / `go test ./...` — verifies API handler types, schema contracts, and idempotency/timeout unit tests.
- `oasdiff breaking openapi/base.yaml openapi/head.yaml` (or `buf breaking`) — detects backward-incompatible API schema changes.
## Learned Edge Cases
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- Implementing a `PUT` endpoint that accepts partial JSON bodies without resetting omitted fields—or a `PATCH` endpoint that overwrites the full record—causes silent data loss. Use `PUT` strictly for full-resource replacement and `PATCH` for partial updates.
- Parsing multi-gigabyte JSON payloads with `JSON.parse()` consumes excessive V8 heap memory -> Use streaming JSON parsers (`stream-json`).
- Firing an async background task without attaching `.catch()` or `try/catch` in Node.js 15+ triggers `unhandledRejection` and immediately terminates the entire server process. Always await or attach an explicit error handler to detached promises.
- **Content Disposition Filename Encoding Corruption**: Including non-ASCII characters in Content-Disposition filenames without RFC 5987 encoding corrupts upload names -> Use filename* parameter with UTF-8 byte directives.
- Outbound gRPC server calls exceeding the default 4MB payload receive limit fail with ResourceExhausted errors when batch query sizes scale. Configure explicit max_receive_message_length options on client channels.
- Enforce a hard upper bound on the `limit` or `per_page` query parameter to prevent database memory exhaustion.
- Sending a message body or `Transfer-Encoding: chunked` on an HTTP `204 No Content` or `304 Not Modified` response violates RFC 9110 and desynchronizes HTTP/1.1 keep-alive socket framing. Strip the body and payload headers whenever emitting `204` or `304`.
- Returning `301` or `302` on a `POST`, `PUT`, or `DELETE` endpoint causes compliant HTTP clients to rewrite the redirected request to `GET` and drop the payload. Return `307` or `308` when the HTTP method and body must be preserved.
- Always include `Vary: Authorization` or `Vary: Cookie` when caching authenticated responses at the CDN level to prevent cross-user data leakage.
- Strictly adhere to HTTP semantics: GET requests must be read-only and never alter database state.
