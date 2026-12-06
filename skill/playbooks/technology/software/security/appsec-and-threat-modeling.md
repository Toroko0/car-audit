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
- **File upload polyglot test**: Upload an `.svg` containing `<script>`, a `.jpg` with `../../app.js` filename, and a `100 KB` zip bomb (`10 GB` uncompressed); verify strict magic-byte inspection, randomized UUID storage key, separate untrusted download origin (`Content-Disposition: attachment`), and decompressed size limit.
- **XSS & CSP verification**: Inject `<img src=x onerror=alert(1)>` and `javascript:alert(1)` in Markdown/URL fields; verify strict escaping/DOMPurify + URL scheme allowlist (`http:`/`https:`/`mailto:`) and non-permissive CSP (no `unsafe-inline`/`unsafe-eval`).
- **Timing-side-channel & crypto audit**: Check webhook HMAC / reset-token comparisons use `crypto.timingSafeEqual`, passwords use Argon2id/bcrypt (`>= 10` cost), and randomness uses CSPRNG (`crypto.randomBytes`), never `Math.random()`.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| String-concatenated SQL/shell (`ORDER BY ${col}`) | User supplies sort column or search input | Full SQL injection or OS command execution despite ORM elsewhere |
| Naive URL blocklist (`!url.includes("localhost")`) | Attacker sends `169.254.169.254`, `[::ffff:127.0.0.1]`, or 302 redirect | SSRF leaks cloud IAM metadata credentials and internal services |
| Serving user-uploaded `.svg`/`.html` on app origin | Attacker uploads SVG with inline JS | Stored XSS on main domain steals session cookies/tokens |
| `path.join(root, req.params.file)` without check | Caller passes `../../../../etc/passwd` | Arbitrary local file read or overwrite |
| `Math.random()` for tokens/OTPs/reset links | Attacker observes sequential outputs | Predictable token space allows account takeover |
| Mass assignment (`User.update(req.body)`) | Caller adds `role: "admin"` or `is_verified: true` | Silent privilege escalation via unallowlisted body fields |
| ReDoS vulnerable regex on user input | Crafted 40-char repetitive string submitted | Event loop / worker CPU pins at 100% -> single-packet DoS |

## Edge Cases
- **Zip Slip & symlink extraction**: Extracting user `.zip`/`.tar` archives containing `../../` paths or symlinks pointing to `/etc/shadow` overwrites host files; reject absolute paths, `..`, and symlinks.
- **Unicode homoglyphs & normalization bypass**: Checking blocklist before NFKC normalization lets fullwidth characters bypass filters and normalize into `<script>` or `../` downstream.
- **Prototype pollution in JS object merges**: Deep-merging `{ "__proto__": { "isAdmin": true } }` corrupts `Object.prototype` across requests; block `__proto__`, `constructor`, `prototype` keys or use `Map`/`Object.create(null)`.
- **XXE & SSRF inside SVG/DOCX/PDF converters**: Headless Chrome, ImageMagick, and LibreOffice fetch external URLs/entities inside uploaded documents unless sandboxed with `--no-sandbox` disabled and network egress blocked.
- **Error-oracle leaks on login/reset**: Returning `"Email not found"` vs `"Wrong password"` (or `200ms` vs `5ms` response timing) enables user enumeration.

## Personas
- **Cloud-Metadata SSRF Hunter**: Tests redirects, IPv6-mapped IPv4, decimal IPs, and DNS rebinding against every URL preview/webhook field.
- **Mass-Assignment Prober**: Injects `role`, `tenant_id`, `credits`, and `__proto__` into every `POST`/`PATCH` JSON body.
- **Polyglot File Uploader**: Uploads malicious SVGs, zip bombs, and `../../` filenames to avatar/import endpoints.
- **ReDoS & Timing Attacker**: Sends pathological regex strings and measures millisecond differences on auth/reset checks.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
