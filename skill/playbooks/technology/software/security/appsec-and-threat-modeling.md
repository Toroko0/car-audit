---
id: technology/software/security/appsec-and-threat-modeling
pillar: technology
subdomain: software
tags: [appsec, threat-modeling, owasp, ssrf, injection]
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
- **Android package visibility audit**: When inspecting apps requesting broad package visibility (`QUERY_ALL_PACKAGES`), verify that queried package details are strictly scoped to necessary profile operations and compliant with store policy disclosures.

## Typical Failures
| Anti-Pattern | Trigger / Cause | Failure Mode |
| :--- | :--- | :--- |
| **Trusting Client Input** | Unsanitized HTTP parameters in queries or shell calls | Remote code execution, SQL injection, or privilege escalation |
| **Broad Network Egress** | Fetching user-supplied URLs without IP filtering | SSRF to cloud metadata (`169.254.169.254`) or internal microservices |
| **Weak Crypto Primitives** | Using ECB mode, weak hashes (MD5/SHA1), or hardcoded keys | Ciphertext predictability, key leakage, or data tampering |
| **Unbounded File Buffering** | Reading entire incoming stream into JVM/Process heap | Out-Of-Memory (OOM) denial of service |

## Edge Cases
- **DNS Rebinding Attacks**: Attacker DNS responds with public IP initially, then returns `127.0.0.1` on second lookup. Prevent by pinning resolved IP to socket connection.
- **Proof Oracle Verification Gap**: Unverified hypotheses reported as critical bugs inflate false positives. Always validate via reproducible test cases or code AST proofs.

## Personas
- **Cloud-Metadata SSRF Hunter**: Tests redirects, IPv6-mapped IPv4, decimal IPs, and DNS rebinding against every URL preview/webhook field.
- **Mass-Assignment Prober**: Injects `role`, `tenant_id`, `credits`, and `__proto__` into every `POST`/`PATCH` JSON body.
- **Polyglot File Uploader**: Uploads malicious SVGs, zip bombs, and `../../` filenames to avatar/import endpoints.
- **ReDoS & Timing Attacker**: Sends pathological regex strings and measures millisecond differences on auth/reset checks.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*

- **Dual-Decoder Alphabet Overlap & Single-Pass DoS Halting**: When maintaining a backward-compatibility router for a legacy encoding (e.g. Base94) alongside standard Base64, synthetic or structural overlap may cause legacy ciphertexts consisting entirely of Base64 characters to decode as valid Base64 headers. If a single-pass authentication policy (SEC-01) halts on GCM tag failure to prevent double-PBKDF2 DoS attacks, these overlapping legacy ciphertexts will fail without attempting secondary decoding. Document this intentional trade-off in the migration spec and protocol compatibility matrix.
- **Immutable `String` password exposure**: Zeroing derived keys and `ByteArray` buffers in `finally` does not clear an immutable `String` password passed by a caller; prefer `CharArray` at UI/crypto boundaries to bound heap retention.
