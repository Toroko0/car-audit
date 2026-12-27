---
id: technology/software/backend/auth-and-sessions
pillar: technology
subdomain: software
tags: [oauth2, jwt, rbac, sessions, authorization]
file_types: ["*.ts", "*.js", "*.py", "*.go", "*.java", "*.kt", "*.rb", "*.cs"]
---
# Domain Playbook: Auth & Sessions

*Covers: Authentication flows (OAuth2, OIDC, SAML, passkeys, API keys), session management, JWT lifecycle, RBAC/ABAC, and multi-tenant isolation.*

## Map
- **Identity vs authorization**: Authentication (`401` who you are) separated from authorization (`403` what resource/action you may touch).
- **Token & session lifecycle**: Issue -> store/transmit -> validate -> refresh/rotate -> revoke/expire (`exp`, `nbf`, `iat`, `jti`).
- **Tenant & ownership boundary**: Every query and mutation binds `principal.tenant_id` and object-level ACLs (IDOR prevention).
- **Cookie/header transport**: `HttpOnly`, `Secure`, `SameSite=Lax|Strict`, CSRF token validation, and CORS `Allow-Origin` policy.
- **Audit trail**: Immutable log of logins, MFA changes, role grants, token revocations, and failed privilege checks.

## Simulate
- **IDOR & cross-tenant trace**: Take a valid token for `Tenant A / User 1` and invoke `GET/PATCH/DELETE` using an object ID from `Tenant B` and a privileged admin endpoint; verify `403`/`404` before any side effect.
- **JWT validation checklist**: Verify signature algorithm is explicitly pinned (`RS256`/`EdDSA`, rejecting `alg: none` and HMAC key-confusion), `iss`, `aud`, and `exp` are enforced with `<= 30s` clock skew.
- **Refresh-token reuse simulation**: Replay a previously rotated refresh token; verify the server detects reuse, revokes the entire token family immediately, and forces re-auth.
- **Revocation propagation timing**: Disable a compromised user or demote an admin; verify max privilege persistence window (access token TTL `<= 5-15 min`, or immediate introspection/denylist check for high-risk actions).
- **Session fixation & CSRF check**: Confirm session ID rotates on login/privilege elevation, and state-changing cookie-authenticated endpoints fail without matching CSRF token or `Origin` check.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Missing object-level auth (BOLA/IDOR) | Caller swaps `/invoices/101` to `/invoices/102` | Cross-tenant data leak or unauthorized mutation |
| Long-lived unrevocable JWTs | `exp` set to 30 days with no denylist | Fired employee or stolen token retains access for weeks |
| `Access-Control-Allow-Origin: *` + credentials | Browser cross-origin fetch with cookies | Credentialed cross-site data exfiltration (if reflected origin) |
| Secrets or PII inside JWT claims | Base64-decoded payload inspected by client | Exposes internal roles, emails, or flags; bloated headers |
| OAuth2 state/PKCE omitted | Login callback accepts forged `code` | Account takeover via login CSRF or auth-code interception |
| Role check only in UI | Frontend hides admin button; API lacks guard | Any `curl` caller executes privileged admin mutations |
| Weak password/OTP rate limits | Unlimited attempts on `/login` or `/verify-otp` | Credential stuffing and 6-digit OTP brute-forcing (`< 10 min`) |

## Edge Cases
- **Multi-role & org-switch race**: User switches from Org A (admin) to Org B (viewer) in tab 1 while tab 2 submits an Org A mutation; bind `org_id` in the request URL/token, not mutable server-side cookie state alone.
- **JWT key rotation (JWKS)**: During signing key rollover, validators must cache JWKS with `kid` lookup and refetch once on unknown `kid` (rate-limited) instead of rejecting valid new tokens.
- **Account merge & email verification**: Never auto-link OAuth logins by unverified `email` claim; require `email_verified: true` and explicit linking.
- **Step-up auth for sensitive changes**: Password reset, MFA disable, API key creation, and payout changes require fresh auth (`auth_time <= 300s`).
- **Clock skew across nodes**: NTP drift `> 60s` rejects freshly minted `iat`/`nbf` tokens; allow bounded `30s` leeway on `nbf`/`exp`.

## Personas
- **Horizontal Attacker**: Iterates sequential UUIDs/integers across every endpoint looking for missing `WHERE tenant_id = ?`.
- **Token Replay Thief**: Captures an expired access token and a one-time refresh token from browser logs and replays them concurrently.
- **OAuth Redirect Manipulator**: Alters `redirect_uri` to `app.example.com.attacker.test` or strips `state`/`code_verifier`.
- **Stale-Privilege Ex-Admin**: Still holds a valid session cookie 30 seconds after being removed from the organization.

## Line-Level & Implementation Checks
- **Algorithm & claim pinning**: Verify `jwt.verify()` / `jwt.decode()` passes an explicit `algorithms: ["RS256"]` (or `["EdDSA"]`) allowlist and enforces `iss`, `aud`, `exp`, and `nbf`.
- **Tenant & object-level scoping (IDOR)**: Check every DB query in authenticated handlers includes `AND tenant_id = $principal_tenant_id` (or `owner_id = $user_id`) rather than fetching by `id` alone.
- **Exact host & redirect URI matching**: Verify OAuth `redirect_uri` and CORS `Origin` checks use exact URL/origin equality (`new URL(origin).origin === allowed`), never `url.includes("example.com")` or `startsWith("https://example.com")` (which matches `example.com.evil.test`).
- **Constant-time secret comparison**: Confirm API key, HMAC, and CSRF token checks use `crypto.timingSafeEqual` / `hmac.compare_digest` rather than `==` / `===`.

## Verification Commands
- `pytest -q tests/auth/` / `npm test` / `go test ./...` — runs IDOR, JWT alg-confusion, refresh-reuse, and CSRF tests.
- `npx tsc --noEmit` / `ruff check .` — catches type/nullability traps in auth middleware and session claims.
## Learned Edge Cases
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- Passing untrusted `kid` header values directly into database queries or file system lookup functions during JWT public key resolution enables SQL injection or arbitrary file read attacks; sanitize `kid` input or restrict lookup to a strict in-memory key map.
- Bind a cryptographically random `nonce` to each OpenID Connect login request and verify it against the returned ID token to prevent replay; validate `state` separately for login CSRF.
- Validating OAuth 2.0 `redirect_uri` parameters using loose domain prefix or wildcard pattern matching allows attackers to register domain variants and exfiltrate authorization codes; enforce exact string equality against pre-registered callback URLs.
- Omitting or skipping validation of the OAuth 2.0 `state` parameter on the authorization callback enables CSRF login-binding attacks. Generate a per-session cryptographic `state` token and verify exact equality on callback.
- Always generate, store, and rigorously validate the `nonce` parameter in OIDC flows to prevent CSRF and replay attacks.
- Emitting `Set-Cookie` with `SameSite=None` without the `Secure` attribute causes modern browsers to silently reject the cookie, breaking cross-site OAuth or embedded iframe sessions. Always pair `SameSite=None` with `Secure` over HTTPS.
- **OAuth Callback Session Drop via SameSite Strict**: Setting SameSite Strict on authentication cookies drops session headers on top level cross site GET redirects -> Use SameSite Lax for session cookies supporting OAuth callback navigations.
- Allow a bounded TOTP time-step tolerance, typically one 30-second step on either side, so small device-clock drift does not reject legitimate codes; enforce replay protection separately.
- Allowing code_challenge_method plain in OAuth2 PKCE flows exposes authorization codes to eavesdropping on mobile custom URI schemes. Enforce code_challenge_method S256 SHA-256 code verifier transformation.
- **Credential Manager false-positive auth failure**: Catching `GetCredentialCancellationException` or `CreateCredentialCancellationException` in a generic `Exception` block flashes error dialogs on user dismissal; handle cancellation exceptions explicitly as no-ops before generic auth errors.
- Maintain a centralized deny-list cache for revoked tokens to allow immediate access cutoff without DB hits.
