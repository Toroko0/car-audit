---
id: technology/software/security/appsec-and-threat-modeling
pillar: technology
subdomain: software
tags: [appsec, threat-modeling, owasp, ssrf, injection]
file_types: ["*.ts", "*.js", "*.py", "*.go", "*.java", "*.kt", "*.cs", "*.rb", "*.php"]
---

# Domain Playbook: AppSec & Threat Modeling

*Covers: STRIDE threat modeling, trust boundaries, injection defense, SSRF, XSS/CSRF, unsafe file handling, and cryptographic hygiene.*

## Map
- **Assets & crown jewels**: Credentials, PII, payment tokens, signing keys, admin actions, and multi-tenant data boundaries.
- **Trust boundaries**: Unauthenticated internet -> edge/WAF -> API auth -> internal services -> DB/object storage -> external webhooks.
- **Input & parser surface**: SQL/NoSQL queries, shell calls, HTML/Markdown renderers, XML/YAML/PDF parsers, and URL fetchers.
- **File upload & egress paths**: Content-type sniffing, path traversal (`../`), image/PDF processor RCE, and outbound SSRF targets (`169.254.169.254`).
- **Cryptographic & header controls**: AEAD encryption (`AES-GCM`/`ChaCha20`), Argon2id/bcrypt password hashing, CSP, HSTS, and constant-time MAC checks.

## Simulate
- **SSRF & DNS-rebinding trace**: Submit callback/import URLs pointing to `127.0.0.1`, `[::1]`, `169.254.169.254`, `10.0.0.0/8`, decimal IP (`2130706433`), or an external domain resolving to `10.0.0.5`; verify outbound fetcher resolves DNS first, blocks private/link-local/loopback CIDRs on the *connected socket IP*, and disables HTTP redirects (or re-validates every hop).
- **Injection & path-traversal check**: Trace user input into SQL (`ORDER BY` / `LIMIT` / table names), shell commands (`exec` vs `execFile` array), template engines, and `path.join(baseDir, userFilename)`; verify parameterized queries and `path.resolve` prefix check (`resolved.startsWith(baseResolved + path.sep)`).
- **File upload polyglot test**: Upload an `.svg` containing `<script>` or an image containing embedded shell payloads; verify content-type header overrides are ignored, MIME type is validated from binary magic bytes, and uploaded files are stored outside the public document root with non-executable permissions.
- **Source-bound proof oracle check**: For every flagged security finding or vulnerability hypothesis, verify exact AST execution paths, binary disassembly, or unit test assertions before reporting to prevent unverified hypotheses.

## Typical Failures
| Anti-Pattern | Trigger / Cause | Failure Mode |
| :--- | :--- | :--- |
| **Trusting Client Input** | Unsanitized HTTP parameters in queries or shell calls | Remote code execution, SQL injection, or privilege escalation |
| **Broad Network Egress** | Fetching user-supplied URLs without IP filtering | SSRF to cloud metadata (`169.254.169.254`) or internal microservices |
| **Weak Crypto Primitives** | Using ECB mode, weak hashes (MD5/SHA1), or hardcoded keys | Ciphertext predictability, key leakage, or data tampering |
| **Unbounded File Buffering** | Reading entire incoming stream into JVM/Process heap | Out-Of-Memory (OOM) denial of service |
| **Missing Path Canonicalization** | Joining base directory with raw user-supplied filename | Path traversal (`../`) overwrites or reads arbitrary server files |

## Edge Cases
- **DNS Rebinding Attacks**: Attacker DNS responds with public IP initially, then returns `127.0.0.1` on second lookup. Prevent by pinning resolved IP to socket connection.
- **Proof Oracle Verification Gap**: Unverified hypotheses reported as critical bugs inflate false positives. Always validate via reproducible test cases or code AST proofs.

## Personas
- **SSRF & Metadata Prober**: Submits `169.254.169.254/latest/meta-data/`, decimal IPs, and DNS-rebinding callbacks to every URL-fetching endpoint.
- **Polyglot File Uploader**: Uploads `.svg` with embedded `<script>` or disguised binary payloads to bypass naive `Content-Type` and extension checks.
- **Injection & Traversal Fuzzers**: Tests `ORDER BY` params, shell wrappers, and `../` archive entries for unparameterized interpolation and canonical-path gaps.
- **Skeptical Proof Reviewer**: Demands AST trace, socket-level check, or unit-test proof for every reported security finding.

## Line-Level & Implementation Checks
- **Exact host & path canonicalization**: Verify URL allowlists parse `new URL(input)` and check exact `url.hostname === allowed` (never `url.includes(...)` or `startsWith`), and file paths check `resolved.startsWith(baseDir + path.sep)`.
- **SSRF socket-IP pinning & redirect disable**: Check outbound URL fetchers resolve DNS, reject RFC1918/loopback/link-local (`169.254.169.254`) IPs on the connected socket, and set `redirect: "error"` / `allow_redirects=False`.
- **Parameterized queries & safe subprocesses**: Grep for template-interpolated SQL (`SELECT ... ${...}`), `eval()`, `dangerouslySetInnerHTML`, and `shell=True` / `exec()` with user strings.
- **AEAD crypto & `CharArray` zeroing**: Verify encryption uses `AES-GCM` / `ChaCha20-Poly1305` with fresh random nonces (never ECB/CBC-without-MAC or static IV), and sensitive buffers are zeroed in `finally`.

## Verification Commands
- `semgrep --config auto .` — scans for SQLi, SSRF, path traversal, weak crypto, and unsafe deserialization patterns.
- `pytest -q tests/security/` / `npm test` / `go test ./...` — runs SSRF-IP-block, path-traversal, and auth-boundary tests.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*

- **Immutable `String` password exposure**: Zeroing derived keys and `ByteArray` buffers in `finally` does not clear an immutable `String` password passed by a caller; prefer `CharArray` at UI/crypto boundaries to bound heap retention.
- **Static Hardcoded Password Salt**: Generate a unique, random salt for every individual user password hash rather than relying on a global static pepper or salt.
- **Predictable Token Generation**: Always use a cryptographically secure pseudo-random number generator for password resets, session IDs, and auth tokens.
- **String Comparison Timing Attack**: Use constant-time string comparison functions when verifying API keys, HMAC signatures, or passwords to prevent timing attacks.
- **Magic Byte Spoofing**: Verify file contents using magic numbers (file signatures) instead of relying solely on the user-provided Content-Type header or extension.
- **Path Traversal on Download**: Never construct file paths directly from user input. Use hashes or UUIDs to map database records to local disk files.
- **Zip Slip Vulnerability**: Validate file paths inside extracted archives to ensure they do not contain ../ sequences that escape the target extraction directory.
- **GraphQL Alias Amplification**: Enforce strict query complexity analysis that accurately scores and limits the use of GraphQL aliases to prevent CPU exhaustion attacks.
- **Batching Denial of Service**: Limit the number of operations allowed in a single GraphQL batch request to prevent CPU exhaustion attacks.
- **Cost Analysis Bypass**: Apply query complexity cost analysis before execution, and ensure aliases cannot be used to bypass depth limits.
- **Introspection Leak**: Disable GraphQL introspection in production environments to prevent attackers from mapping the entire API surface and internal schemas.
- **Java Object Deserialization**: Never accept serialized Java objects (e.g., ObjectInputStream) from untrusted client requests. Mandate JSON or Protocol Buffers for data exchange.
