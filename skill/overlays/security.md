# Overlay: Security

*Cross-cutting risk overlay — budget-ranked alongside matched primary rules (up to 4 overlays).*

## Triggers
`auth`, `authz`, `login`, `jwt`, `oauth`, `session`, `rbac`, `permission`, `role`, `sql`, `query`, `webhook`, `hmac`, `signature`, `secret`, `token`, `api_key`, `ssrf`, `xss`, `prompt`, `untrusted`, `cors`, `admin`, `upload`.

## Adversarial Checks
1. **Auth & AuthZ (IDOR / BOLA) Bypass:** Verify every protected route and action enforces both authentication and server-side resource ownership/tenant checks; never trust client-supplied identity, role, or tenant fields.
2. **Injection & Trust Boundaries (SQLi / XSS / SSRF / Cmd / Prompt):** Trace untrusted inputs into SQL identifiers (e.g., dynamic ordering/column names), shell execution, HTML templates, outbound fetches (block loopback/RFC1918/metadata IPs), and LLM instructions (isolate `<untrusted_target>` data from system rules).
3. **Webhook Signature & Replay Verification:** Require constant-time HMAC signature verification plus bounded timestamp tolerance on inbound webhooks; reject mutable caller headers, IP allowlists, or static shared string checks.
4. **Secret & Key Exposure:** Confirm zero API keys, signing secrets, or credentials appear in source, client bundles, git history, logs, or verbose error responses.
5. **Fail-Closed Defaults & Validation:** Verify auth gates, CORS allowlists, upload MIME/size limits, and permission checks reject by default when config, headers, or claims are missing or malformed.
6. **Verify & Guard Check:** Confirm callers/middleware/framework defaults do not already enforce the missing gate, then trace unauthenticated, cross-tenant, and tampered inputs (`401`/`403` rejection + parameterized sinks; `OBSERVED`/`INFERRED`).
