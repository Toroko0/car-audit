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
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Conflict-Free Candidate Rule Contributions**: <Trigger + failure mechanism + concrete fix in <= 2 concise lines.>
- **AES ECB Cipher Pattern Leakage**: Encrypting structured sensitive data using AES in Electronic Codebook (ECB) mode reveals underlying visual and structural patterns of the plaintext. Fix: Use AES in Galois/Counter Mode (AES-GCM) or Cipher Block Chaining (CBC) with a cryptographically secure random Initialization Vector (IV).
- **API Pagination Using Offset Breaks Under Concurrent Inserts**: Implementing deep collection pagination with SQL OFFSET and LIMIT causes skipped or duplicated items whenever new records insert ahead of the reader's current page and slows linearly as offset grows. Use stable keyset cursor pagination tied to an indexed monotonic sort tuple.
- **Asynchronous Consent Revocation Lag**: Delaying user consent opt-out synchronization across downstream marketing data pipelines leads to illegal communications after opt-out requests. Fix: Publish user consent revocation events immediately to an event bus and enforce real-time consent state checks prior to sending marketing messages.
- **Breaking API Enum Additions**: Treat adding new values to an existing enum as a breaking change for statically typed API clients.
- **Accidental Public Cache**: Explicitly set `Cache-Control: private` on endpoints returning user-specific data to prevent shared intermediate proxies from caching the response.
- **REST Content-Type Charset Header Parameter Deserialization Bypass**: Strict string matching on Content-Type header values drops requests or bypasses validation when clients append parameters like charset=utf-8. Parse Content-Type headers using media type utilities rather than exact string equality.
- **BigInt JSON Number Precision Loss**: Serializing 64 bit integer IDs as raw JSON numbers causes truncation in JavaScript client applications -> Format 64 bit integer IDs as string types in JSON API schemas.
- **Content Disposition Filename Encoding Corruption**: Including non-ASCII characters in Content-Disposition filenames without RFC 5987 encoding corrupts upload names -> Use filename* parameter with UTF-8 byte directives.
- **Array Query Parameter Parsing Mismatch**: Passing array values in REST query parameters without defining serialization styles causes client server parsing errors -> Specify explicit OpenAPI query array serialization styles like explode matrix.
- **Cursor Decoding Exception**: Wrap base64 cursor decoding in a try-catch block and return a 400 Bad Request rather than throwing a 500 Internal Server Error.
- **Cursor Pagination Data Leak**: Encrypt or securely sign pagination cursors to prevent clients from reverse-engineering internal database auto-increment IDs.
- Emit standard Deprecation and Sunset HTTP headers months in advance before permanently retiring an API endpoint.
- Use Weak ETags (`W/"..."`) if the response payload might undergo semantic-preserving transformations (like gzip compression) by intermediate proxies.
- Passing single query string parameters without explicit type constraints in FastAPI or Pydantic coerces raw scalar strings into single-element lists without schema validation. Define explicit Query constraints or list schema validation on query parameters.
- Computing SHA-256 hashes for GraphQL Automatic Persisted Queries without normalizing whitespace and field order causes cache misses across different client SDK builds. Canonicalize query strings before hashing APQ keys.
- Enforce maximum query depth and complexity scoring on GraphQL endpoints to prevent nested relation DOS.
- Query depth calculators ignoring inline fragment and fragment spread expansion allow clients to hide deeply nested queries from depth-limiting validation. Expand all fragments during AST traversal before applying depth validation limits.
- Implement DataLoader pattern in GraphQL resolvers to batch and cache database requests for nested relational fields.
- Sending HTTP/2 keepalive PING frames on idle gRPC connections without active streams causes servers to reject calls with ENHANCE_YOUR_CALM rate limits. Set permit_without_stream to false on client channels.
- Outbound gRPC server calls exceeding the default 4MB payload receive limit fail with ResourceExhausted errors when batch query sizes scale. Configure explicit max_receive_message_length options on client channels.
- Sending HTTP/2 custom gRPC metadata keys containing uppercase letters triggers HTTP/2 protocol stream RST errors because HTTP/2 header keys must be strictly ASCII lowercase. Enforce lowercase key formatting in custom gRPC metadata interceptors.
- Ensure reverse proxies and CDNs include the API version header in the cache key (Vary) when using header-based versioning.
- Setting additionalProperties to false in root OpenAPI request schemas rejects requests from updated clients sending new forward-compatible fields. Allow unknown properties or use versioned schema validation.
- Unanchored complex regular expressions in JSON Schema patternProperties trigger catastrophic backtracking CPU spikes on untrusted property names. Anchor regular expressions with ^ and $ and set strict regex execution timeouts.
- Standard JSON Schema uuid format validators rejecting uppercase hex characters fail on valid client UUIDs generated in uppercase by legacy systems. Normalize UUID string parameters to lowercase prior to validation.
- Strictly adhere to HTTP semantics: GET requests must be read-only and never alter database state.
- Disallow deep offset pagination (e.g., offset > 10000) and enforce keyset (cursor) pagination for massive datasets.
- Polymorphic OpenAPI schemas using oneOf with discriminator throw unhandled deserialization errors on new API payload types if mapping lacks a fallback or default class. Define an explicit default mapping or catch unknown discriminator values gracefully.
- Strict enum deserializers throwing exceptions on unrecognized string enum values break backwards compatibility when backend services add new enum options. Map unknown enum values to an UNKNOWN fallback state.
- Schema deserializers confusing missing optional fields with explicit null JSON properties overwrite database values with nulls during partial updates. Use explicit tri-state wrappers in DTO mapping.
- Enforce a hard upper bound on the `limit` or `per_page` query parameter to prevent database memory exhaustion.
- Use cursor-based pagination (keyset) instead of offset-based pagination for large tables to prevent latency.
- Ensure PATCH endpoints properly differentiate between null explicit values and undefined missing fields during partial updates.
- Require an Idempotency-Key header on critical POST endpoints to safely allow clients to retry requests on network timeouts.
- Reusing deleted tag numbers in Protobuf wire definitions silently misinterprets field values in legacy clients reading cached binary payloads. Mark deleted tags as reserved in proto definitions.
- Use entity versioning or sequence numbers in API payloads to reject updates based on stale client state (Optimistic Concurrency).
- Server-Sent Events HTTP streaming responses left idle allow intermediate proxies to terminate connections after 60s idle timeouts. Send periodic ping comment frames every 15s to keep connections alive.
- Avoid unbounded retries on 504 Gateway Timeout which triggers connection pool exhaustion. Apply jittered exponential backoff and circuit breakers.
- Always include `Vary: Authorization` or `Vary: Cookie` when caching authenticated responses at the CDN level to prevent cross-user data leakage.
- Bound retries after 504 responses, use jittered backoff and a circuit breaker, and retry only idempotent or otherwise safe operations; unbounded retries can exhaust upstream connection pools during an outage.
- Enforce a maximum item count for batch API arrays during schema validation; an unbounded request can trigger thousands of database operations and exhaust server resources.
- Require clients to send the version's `ETag` in `If-Match` for concurrent `PUT` or `PATCH` updates, and reject stale writes with `412 Precondition Failed` instead of silently overwriting newer data.
- Enforce authorization checks at the individual field resolver level, not just at the top-level query or mutation entry point.
- Instantiate a new DataLoader instance per individual HTTP request, never globally across the server, to prevent cross-request data leakage and OOM.
- Optimize cross-subgraph entity resolution (e.g., `__resolveReference`) by batching requests, as naive federation routing can cause massive N+1 network storms.
- Audit the gateway query plan to ensure fields are fetched from the most optimal subgraph, avoiding bouncing back and forth between services.
- Strictly namespace types and enums across GraphQL subgraphs to prevent schema composition failures when merging the federated supergraph.
- Require a unique client-generated mutationId parameter on state-changing GraphQL mutations to enforce idempotency.
- Design GraphQL mutation payloads to return a structured list of user errors rather than failing the entire request at the top level.

