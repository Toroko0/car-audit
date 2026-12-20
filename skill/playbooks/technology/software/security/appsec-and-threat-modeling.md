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
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*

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
- Use Object.create(null) or robust deep-merge libraries when recursively merging parsed JSON payloads to prevent JavaScript prototype pollution.
- Do not expose the exact response time or verbose error messages for outbound webhooks, which attackers use for blind internal port scanning.
- Require IMDSv2 (metadata tokens) on cloud compute instances and block unauthenticated requests to 169.254.169.254 to mitigate SSRF credentials theft.
- Disable following HTTP redirects entirely on outbound fetches, or re-validate the redirected URL against the SSRF IP blocklist before following it.
- Always use safe parsing functions (e.g., yaml.safe_load in Python) when deserializing YAML from untrusted sources to prevent remote code execution.
- Never construct shell commands using string concatenation. Use native execution APIs (e.g., execFile) that separate the executable from its arguments.
- Sanitize incoming JSON payloads to strip unexpected NoSQL operators (e.g., $gt, $ne) before passing them to database queries.
- Disable external entity resolution (e.g., DTDs) in all XML parsers to prevent attackers from reading arbitrary local files or SSRF.
- Issuing authentication session cookies without `HttpOnly`, `Secure`, and `SameSite=Lax` (or `Strict`) exposes session tokens to `document.cookie` XSS theft and cross-site CSRF requests. Set all three attributes on every session cookie.
- Never combine `Access-Control-Allow-Origin: *` with `Access-Control-Allow-Credentials: true` in API response headers, as this misconfiguration violates CORS specs and risks credential exposure.
- Adding `'unsafe-inline'` or `*` to a Content-Security-Policy `script-src` directive allows any injected inline `<script>` or event handler to execute, defeating CSP's primary XSS mitigation. Use per-request cryptographic nonces (`'nonce-...'`) or script hashes.
- Implementing account-deletion, unsubscribe, or approval actions as `GET` endpoints allows browser link-prefetchers, `<img>` tags, and CSRF attacks to trigger state changes silently. Require `POST`/`DELETE` with CSRF tokens for all state-changing routes.
- Encrypt sensitive Personally Identifiable Information (PII) before persisting it to IndexedDB, as browser storage is accessible to any script running on the origin.
- Store sensitive authentication tokens (like JWTs) in HttpOnly, Secure, SameSite cookies to protect them from XSS exfiltration, rather than in `localStorage`.
- Be aware that `sessionStorage` is strictly scoped to a single tab. Do not use it for state that must securely sync or authenticate across multiple open tabs.
- Always pass user-generated HTML through a strict sanitizer (like DOMPurify) before injecting it into React using dangerouslySetInnerHTML.
- Sanitize URLs to ensure they use safe protocols (http/https) and explicitly reject `javascript:` or `data:` URIs when binding dynamic data to href attributes.
- Treat data retrieved from `localStorage` as untrusted user input and sanitize it before rendering, as XSS vulnerabilities on any subdomain can poison the storage.
- Always explicitly verify the `event.origin` in `window.addEventListener("message")` to prevent malicious iframes or tabs from injecting commands.
- Querying records solely by `WHERE id = ?` on `/api/invoices/:id` without scoping to `AND tenant_id = ?` (or `user_id = ?`) allows authenticated users to enumerate and read other tenants' records (IDOR). Always enforce tenant/owner authorization in every data query.
- Avoid deserializing untrusted byte streams using native object deserializers or pickle modules to prevent remote code execution via object injection.
- Pin JWT verification to an explicit server-side algorithm allowlist and reject `none` or unexpected symmetric algorithms, because trusting the token header `alg` field enables algorithm-confusion attacks using a public key as an HMAC secret.
- Calling `jwt.verify()` without an explicit `algorithms` allowlist permits `alg: none` or `HS256` key-confusion attacks where an RSA public key is used as an HMAC secret. Always pin `algorithms` to the expected asymmetric or symmetric algorithm.
- Calling `Buffer.allocUnsafe(size)` in Node.js allocates unzeroed memory that may contain stale secrets, tokens, or PII from previous allocations. Use `Buffer.alloc(size)` for zero-filled buffers unless the entire buffer is overwritten before exposure.
- Making PKCE `code_challenge` optional on an OAuth 2.0 public-client flow allows an attacker to intercept the authorization `code` and exchange it without a `code_verifier`. Require `S256` PKCE for all public clients and reject `plain` or missing challenges.
- Redirecting users after login to an unvalidated `?next=` or `?redirect_uri=` query parameter allows attackers to craft trusted-domain phishing links (`https://app.example.com/login?next=https://evil.example`). Validate that redirect targets are relative paths or match an exact allowlist of origins.
- Never pass raw HTTP request body objects directly into database update methods; explicitly whitelist allowed updatable fields to prevent Mass Assignment privilege escalation.
- Always canonicalize and validate filename paths against an allowed storage directory before streaming files to prevent directory traversal exploits.
- Extracting `.zip` or `.tar` archives by joining entry filenames directly to the destination directory allows `../../` entries (Zip Slip) to overwrite arbitrary files on disk. Canonicalize each resolved path and verify it starts with the target directory prefix.
- Merging untrusted JSON objects recursively in JavaScript without rejecting `__proto__`, `constructor`, and `prototype` keys pollutes `Object.prototype` across the process. Use `Object.create(null)` maps or explicitly skip prototype keys during deep merges.
- Passing `shell=True` to `subprocess.run()` or `Popen()` with interpolated strings allows shell metacharacters (`;`, `|`, `$()`) to execute arbitrary commands. Pass an argument list with `shell=False` (the default).
- Passing user-supplied or CMS-sourced HTML into React's `dangerouslySetInnerHTML` without running a strict allowlist sanitizer (such as `DOMPurify.sanitize()`) executes embedded `<script>` or `onerror` payloads. Always sanitize untrusted HTML before rendering.
- Running user-supplied strings against regular expressions with nested quantifiers (such as `(a+)+`) on a single-threaded event loop causes catastrophic backtracking and CPU hang (ReDoS). Use linear-time RE2 engines, bound input lengths, or avoid nested quantifiers.
- Untracked data flow modifications invalidate trust boundaries; require architectural threat model diffs on every PR affecting trust domains.
- Reflecting untrusted request Origin headers into Access-Control-Allow-Origin with Access-Control-Allow-Credentials true exposes user sessions to cross-site data theft. Validate Origin headers against a strict domain whitelist.
- Enabling GraphQL introspection queries in production API deployments exposes internal schema types, mutations, and field deprecations to attackers. Disable introspection queries on public production GraphQL gateways.
- Validating JWT tokens without enforcing explicit signature verification algorithms allows attackers to bypass authentication using algorithm none header values. Restrict allowed JWT verification algorithms to HMAC-SHA256 or RS256.
- Never render unvalidated user input directly inside server-side template engines to prevent Server-Side Template Injection (SSTI) leading to remote code execution.

