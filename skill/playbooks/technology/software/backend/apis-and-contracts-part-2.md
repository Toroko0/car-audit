---
id: technology/software/backend/apis-and-contracts-part-2
pillar: technology
subdomain: backend
tags: [rest-api, openapi, idempotency, versioning, webhooks]
file_types: ["*.ts", "*.js", "*.py", "*.go", "*.java", "*.kt", "*.rs", "*.yaml", "*.yml", "*.proto", "*.graphql"]
---
# Domain Playbook: Apis And Contracts (Part 2)

*Covers: Additional edge cases overflowed from `apis-and-contracts.md`.*

## Map
- Identify modules, entry points, and configuration relevant to apis and contracts (part 2).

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
- Use Automated Persisted Queries (APQ) to reduce network payload size and allow CDN caching of complex GraphQL queries via standard HTTP GET requests.

*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Enforce query-depth and complexity limits on public GraphQL endpoints; deeply nested relations can multiply resolver work and database load even when the request is syntactically valid.
- Naive AST depth calculators that evaluate query depth without resolving inline fragment references or directive aliases permit deeply nested cyclic GraphQL queries to bypass depth filters and exhaust server call stacks.
- Processing gRPC Update requests without enforcing google.protobuf.FieldMask validation causes unpopulated primitive fields in proto3 to zero-initialize and overwrite existing database state with default values.
- Omitting Context cancellation listeners on gRPC server streaming handlers causes worker threads to continue pushing messages to closed transport streams. Monitor Context.isCancelled on server stream iterations.
- Configure the application server keep-alive timeout slightly longer than the upstream load balancer's idle timeout so the balancer does not reuse a socket the server has already closed.
- Using standard JSON deserializers for RFC 7396 application/merge-patch+json handlers without distinguishing explicit null from omitted fields causes accidental deletion of missing payload fields during resource partial updates.
- Validating nested string pattern formats across multiple anyOf OpenAPI schemas without catastrophic backtracking guards causes CPU saturation when parsing adversarial strings.
- Omitting explicit schema mapping entries in OpenAPI oneOf discriminator definitions causes code generators and SDK validators to fallback to strict structural matching, silently failing or mis-deserializing polymorphic API payloads with overlapping optional properties.
- Propagate incoming request deadlines across downstream calls and set each timeout to the remaining budget so downstream work stops when the caller's deadline expires.
- Forwarding HTTP/1.1 requests where reverse proxies and backend servers disagree on Transfer-Encoding chunk extensions or duplicate Content-Length headers enables HTTP request smuggling and cache poisoning.
- Verifying user authentication tokens without checking if the authenticated user owns the specific object id requested in URL parameters triggers Broken Object Level Authorization (BOLA/IDOR).
- Storing European Union (EU) user personal data on US-based cloud storage buckets without data residency routing violates GDPR data transfer laws. Fix: Implement region-aware storage routing that directs EU user uploads strictly to isolated EU cloud region buckets (eu-central-1).
- Instantiating a singleton DataLoader instance across HTTP requests instead of creating a fresh instance per request causes batching caches to leak private data across user sessions. Fix: Instantiate all DataLoader instances strictly within the per-request HTTP context middleware and destroy them upon request completion.
- Anonymizing DICOM medical images by stripping standard public metadata tags while ignoring vendor-specific private tags ((0029,xx)) leaks patient PII. Fix: Use strict DICOM PS 3.15 Annex E anonymization profiles that strip all un-sanitized private tags by default.
- Exhausting the operating system's default ephemeral port range during bursty outbound client connections blocks all new outgoing network connections. Fix: Expand the local OS ephemeral port range (ip_local_port_range = 1024 65535) and lower 	cp_fin_timeout.
- In Go modules targeting `< 1.22`, taking `&v` or referencing a `for range` loop variable inside a goroutine or closure shares a single variable across iterations. Shadow `v := v` inside the loop body or set `go 1.22`+ in `go.mod`.
- Reject GraphQL requests that batch an excessive number of queries in a single JSON array to bypass individual query complexity limits and cause CPU starvation.
- Querying the database inside a nested GraphQL field resolver without request-scoped batching triggers N+1 queries for every list response. Wrap per-entity lookups in a per-request `DataLoader` to batch keys into a single query.
- Exposing a GraphQL endpoint without enforcing query depth or query complexity validation allows malicious clients to issue deeply nested recursive queries that exhaust server CPU and RAM. Fix: Integrate query depth limiting (e.g., max depth=5) and query complexity analysis middleware to reject expensive queries before execution.
- Deleting deprecated fields from a GraphQL schema without monitoring active field usage in telemetry breaks older mobile client versions that haven't updated yet. Fix: Annotate fields with @deprecated(reason: "...") and track query field telemetry for 90 days prior to actual field removal.
- Hardcoding a single static RSA private key across multiple tenant installations allows any tenant to decrypt traffic from all other tenants. Fix: Generate unique, isolated cryptographic key pairs per tenant during deployment and store them securely in a Key Management Service (KMS).
- Returning `301` or `302` on a `POST`, `PUT`, or `DELETE` endpoint causes compliant HTTP clients to rewrite the redirected request to `GET` and drop the payload. Return `307` or `308` when the HTTP method and body must be preserved.
- Sending a message body or `Transfer-Encoding: chunked` on an HTTP `204 No Content` or `304 Not Modified` response violates RFC 9110 and desynchronizes HTTP/1.1 keep-alive socket framing. Strip the body and payload headers whenever emitting `204` or `304`.
- Implementing a `PUT` endpoint that accepts partial JSON bodies without resetting omitted fields—or a `PATCH` endpoint that overwrites the full record—causes silent data loss. Use `PUT` strictly for full-resource replacement and `PATCH` for partial updates.
- Reading invasive arterial blood pressure (IBP) transducer signals without enforcing periodic hydrostatic zero-point re-calibration introduces measurement drift. Fix: Implement automated zero-point calibration prompts in clinical software prior to recording diagnostic blood pressure baselines.
- Accepting incoming JSON Web Tokens (JWT) without enforcing asymmetric signature verification algorithms allows attackers to forge tokens using lg: "none". Fix: Strictly mandate allowlisted signature algorithms (e.g., RS256) in JWT verification middleware and reject tokens with lg: "none".
- Auto-binding un-sanitized JSON request bodies directly to ORM database models allows attackers to overwrite administrative fields (like is_admin or
- Leaving Nagle's algorithm enabled (TCP_NODELAY=false) on low-latency socket servers interacts with TCP Delayed ACKs to introduce 200ms round-trip latency stalls. Fix: Disable Nagle's algorithm by setting TCP_NODELAY=true (TCP socket option) on all real-time API server sockets.
- Parsing JSON payloads containing 64-bit integer IDs above `Number.MAX_SAFE_INTEGER` (2^53 - 1) with `JSON.parse()` silently rounds trailing digits due to IEEE 754 double-precision floats. Serialize 64-bit IDs as JSON strings in the API contract or use a `BigInt`-aware parser.
- Using `URLSearchParams` to build signed URLs or API query strings encodes spaces as `+` (`application/x-www-form-urlencoded`), which mismatches RFC 3986 `%20` expectations and breaks HMAC signature verification. Use `encodeURIComponent` when `%20` is required.
- Returning early after checking `res.ok` or `res.status` in Node.js `fetch()` without consuming or canceling `res.body` leaves the underlying socket open. Always call `await res.body?.cancel()` or read the body (`res.text()` / `res.json()`) on all branches.
- Firing an async background task without attaching `.catch()` or `try/catch` in Node.js 15+ triggers `unhandledRejection` and immediately terminates the entire server process. Always await or attach an explicit error handler to detached promises.
- Comparing cryptographic HMAC signatures or API tokens using standard string equality (==) introduces timing side-channel vulnerabilities. Fix: Verify HMAC signatures using constant-time byte comparison functions (crypto.timingSafeEqual or MessageDigest.isEqual).
- Logging raw HTTP request payloads or user objects without masking Personally Identifiable Information (PII) exposes unencrypted sensitive data in log aggregators. Fix: Implement custom log masking layout filters that automatically redact fields matching sensitive key names (e.g., ssn, password, credit_card).
- Calling synchronous blocking libraries (such as `requests.get()` or `time.sleep()`) directly inside an `async def` coroutine freezes the entire `asyncio` event loop for all concurrent requests. Use async clients or offload blocking calls via `await asyncio.to_thread(...)`.
- Executing deep quantum circuits with high gate counts without dynamical decoupling or error mitigation algorithms exceeds qubit T1/T2 coherence times, destroying quantum state information. Fix: Apply zero-noise extrapolation (ZNE) and dynamical decoupling pulse sequences to suppress environmental decoherence.
- Reading quantum state measurement probabilities without applying calibration matrix error mitigation corrupts final probability distribution outputs. Fix: Construct a quantum measurement calibration matrix via state preparation experiments and invert it to calibrate raw readout counts.
- Transpiling quantum circuits to target quantum processing units (QPUs) without optimizing qubit layout mapping introduces excessive SWAP gates that degrade circuit fidelity. Fix: Use layout optimization passes (like SABRE transpiler) to map high-interaction virtual qubits to adjacent physical QPU nodes.
- Streaming critical patient physiological telemetry over TCP without priority QoS queues causes packet buffering stalls that drop real-time alarm alerts. Fix: Stream telemetry over UDP with forward error correction (FEC) and prioritize alert packets using DiffServ DSCP network tagging.
- When mutating a nested REST resource, explicitly validate that the child entity belongs to the parent entity in the URL path to prevent Broken Object Level Authorization (BOLA).
- Parse `Retry-After` as either delta-seconds or HTTP-date, not just an integer; cap the resulting delay so valid 429 responses do not become `NaN` or cause unbounded waits.
- Resolving nested relational fields without DataLoader batching in GraphQL resolvers triggers exponential database queries -> Implement DataLoader request batching and caching.
- Parsing multi-gigabyte JSON payloads with `JSON.parse()` consumes excessive V8 heap memory -> Use streaming JSON parsers (`stream-json`).
- Opening and rapidly tearing down short-lived TCP socket connections without HTTP connection pooling exhausts all available ephemeral ports in TIME_WAIT state. Fix: Enable HTTP persistent connections (keep-alive) and reuse pooled HTTP clients across API requests.

