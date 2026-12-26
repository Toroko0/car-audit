# Overlay: Security

*Cross-cutting risk overlay — compose with 1 primary structural leaf (max 3 leaves per batch).*

## Triggers
`auth`, `authz`, `login`, `jwt`, `oauth`, `session`, `rbac`, `permission`, `role`, `sql`, `query`, `webhook`, `hmac`, `signature`, `secret`, `token`, `api_key`, `ssrf`, `xss`, `prompt`, `untrusted`, `cors`, `admin`, `upload`.

## Adversarial Checks
1. **Auth & AuthZ (IDOR / BOLA) Bypass:** Verify every protected route and action enforces both authentication and server-side resource ownership checks; never trust client-supplied `user_id`, `role`, or `tenant_id` (see `privacy.md` for storage/query partitioning).
2. **Injection, Traversal & Trust Boundaries (SQLi / XSS / SSRF / Cmd / Path / Prompt):** Trace untrusted inputs into SQL identifiers (`ORDER BY`, `sort_by`), shell execs, HTML templates, resolved file paths (block `../` & symlink escapes), outbound fetches (block loopback/RFC1918/metadata IPs), and LLM instructions (isolate data from system rules).
3. **Webhook Signature & Replay Verification:** Require constant-time HMAC signature validation plus bounded timestamp tolerance on inbound webhooks; reject `User-Agent`, IP allowlist, or shared static string checks.
4. **Secret, Key & Supply-Chain Exposure:** Confirm zero API keys, signing secrets, or credentials appear in source, client bundles, git history, logs, or verbose errors; flag unpinned CI actions, `pull_request_target` checkouts, and untrusted `preinstall`/`postinstall` hooks.
5. **Fail-Closed Defaults, Cookies & Validation:** Verify auth gates, CORS allowlists, CSRF defenses, session cookies (`HttpOnly`, `Secure`, `SameSite`), upload MIME/size limits, and permission checks reject by default when config, headers, or claims are missing or malformed.
6. **Verify:** Trace an unauthenticated, cross-tenant, path-traversal, and tampered-input request per entry point; confirm `401`/`403` rejection and parameterized sinks (`INFERRED`/`OBSERVED`).
