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
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Credential Manager false-positive auth failure**: Catching `GetCredentialCancellationException` or `CreateCredentialCancellationException` in a generic `Exception` block flashes error dialogs on user dismissal; handle cancellation exceptions explicitly as no-ops before generic auth errors.
- **Bearer Token Query Parameter Leakage**: Accepting access tokens in HTTP GET query parameters leaks credentials to server access logs -> Require Bearer tokens exclusively in Authorization HTTP request headers.
- **Missing Login Rate Limit**: Implement strict IP and user-based rate limiting on all authentication endpoints to prevent credential stuffing.
- **OAuth Callback Session Drop via SameSite Strict**: Setting SameSite Strict on authentication cookies drops session headers on top level cross site GET redirects -> Use SameSite Lax for session cookies supporting OAuth callback navigations.
- **SameSite Cookie CSRF Bypass**: Set SameSite=Lax or Strict on all session cookies to prevent cross-site request forgery.
- **Static IP Binding Risk**: Avoid strictly binding session cookies to a single IP address, as mobile users frequently jump between cellular and WiFi networks, destroying UX.
- **Array IDOR Vulnerability**: Validate ownership for every single ID when bulk processing an array of entity IDs, not just the first one.
- **Predictable IDOR Vulnerability**: Use unpredictable UUIDs instead of sequential auto-incrementing integers for public-facing resource identifiers.
- **Hardcoded JWKS Keys**: Fetch and cache JSON Web Key Sets (JWKS) dynamically with automatic background refresh to support seamless upstream key rotation.
- **JWT None Algorithm Vulnerability**: Enforce asymmetric signature validation by strictly hardcoding the expected algorithm list during verification. Reject "none" alg headers.
- **JWT Audience Claim Wildcard Subdomain Auth Bypass**: Using wildcard regular expression matches for JWT audience aud validation allows cross-service token replay across subdomains. Enforce strict string equality on expected audience identifiers.
- **Unbounded JWT Expiry**: Set short expiration times on JWTs (e.g., 15 minutes) and implement refresh token rotation to limit exposure window.
- Resolving JSON Web Key Sets dynamically from un-validated client JWT jku header URLs enables Server-Side Request Forgery and internal key injection. Restrict JWKS resolution to pre-configured trusted identity provider domains.
- Reading public key files using un-sanitized JWT kid header parameters allows attackers to execute path traversal attacks to sign tokens with public local file bytes. Sanitize kid parameters or use whitelist mapping.
- Allowing the JWT header algorithm alg none or failing to enforce explicit allowed signature algorithms allows unauthenticated attackers to forge arbitrary claims. Pin JWT signature verification algorithms explicitly.
- Do not encode highly mutable permissions or roles directly in long-lived JWTs. Fetch fine-grained permissions dynamically at the resource server.
- Keep JWT payloads minimal (e.g., User ID, Roles). Do not store massive profile objects in the token, as it bloats every HTTP request header.
- Accepting Time-based One-Time Password codes without recording used time steps within the 30-second window allows credential replay attacks. Store used TOTP codes in a cache until the time window expires.
- Allowing code_challenge_method plain in OAuth2 PKCE flows exposes authorization codes to eavesdropping on mobile custom URI schemes. Enforce code_challenge_method S256 SHA-256 code verifier transformation.
- Prefix string matching on OAuth2 redirect_uri without strict URL parsing allows path traversal bypasses. Validate redirect_uri using exact URL equality against pre-registered URIs.
- Omitting CSRF state parameter verification during OAuth2 authorization code callbacks allows attackers to bind malicious external accounts to legitimate victim sessions. Enforce cryptographically binding session-tied state parameters.
- Always generate, store, and rigorously validate the `nonce` parameter in OIDC flows to prevent CSRF and replay attacks.
- Relying on browser origin headers without strictly checking clientDataJSON.origin in WebAuthn registration and authentication assertions enables phishing relays. Verify clientDataJSON.origin matches expected RP origin domain.
- Transition from pure RBAC (Role-Based Access Control) to ABAC (Attribute-Based Access Control) when business rules require hundreds of highly specific, overlapping roles.
- Granting wildcard permission patterns like tenant star to custom role definitions unintentionally delegates administrative capabilities over sensitive sub-resources. Require explicit permission mapping without top-level wildcards.
- Implement a short grace period (e.g., 30 seconds) for rotated refresh tokens to accommodate concurrent network requests from the same client.
- Implement refresh token rotation and automatic reuse detection to revoke access if a refresh token is stolen and used by an attacker.
- Refreshing access tokens without invalidating previous refresh tokens in a family tree allows compromised refresh tokens to stay active indefinitely. Revoke the entire refresh token family immediately when token reuse is detected.
- Relying on SameSite Lax cookies for CSRF defense on HTTP POST endpoints allows CSRF when forms are submitted via top-level window navigation. Require explicit anti-CSRF tokens or SameSite Strict on state-changing endpoints.
- Verifying SAML XML signatures without validating assertion element XPaths allows XML Signature Wrapping attacks that inject fake assertions. Require strict XPath-bound signature validation on SAML assertions.
- Setting authentication session cookies without the HttpOnly attribute exposes raw session tokens to client-side JavaScript execution during Cross-Site Scripting incidents. Enforce HttpOnly and Secure flags on all session cookies.
- Maintaining the same HTTP session ID cookie across user login state transitions allows attackers to hijack pre-seeded session keys. Regenerate session identifiers immediately upon successful user authentication.
- Retaining pre authentication session identifiers after successful user login allows session fixation attacks -> Regenerate session ID and issue new session token immediately upon authentication.
- Link user accounts strictly using the immutable `sub` (subject) claim from the ID provider, never the mutable email address.
- Sanitize or mask the Authorization header and query parameters in application logs and APM tools to prevent credential leakage.
- Maintain a centralized deny-list cache for revoked tokens to allow immediate access cutoff without DB hits.
- Use constant-time string comparison when verifying session IDs or API tokens to prevent attackers from inferring valid tokens via timing side-channels.
- Do not rely on CORS alone to protect cookie-authenticated state changes; simple form-encoded cross-site requests can be sent without a preflight, so use CSRF tokens or appropriate SameSite cookies and validate request content types.
- If logout or administrative revocation must take effect before JWT expiry, check a bounded deny-list keyed by token ID and retain entries only until token expiration; purely stateless validation otherwise preserves access.
- Strictly validate the redirect_uri parameter against a hardcoded allowlist to prevent open redirect phishing attacks.
- Enforce PKCE (Proof Key for Code Exchange) on all OAuth2 authorization code flows, especially for public clients like mobile apps.
- Validating OAuth 2.0 PKCE code verifier strings without checking 43-character minimum length reduces code challenge entropy. Reject PKCE code verifiers shorter than 43 unreserved URL characters.
- Generate and validate a cryptographically random state parameter in OAuth flows to prevent login cross-site request forgery.
- Bind a cryptographically random `nonce` to each OpenID Connect login request and verify it against the returned ID token to prevent replay; validate `state` separately for login CSRF.
- Store password-reset tokens hashed, give them a short expiry, and invalidate them immediately after use so an exposed link cannot be replayed later.
- Set the `Secure` attribute whenever a cookie uses `SameSite=None` and serve it over HTTPS; modern browsers reject `SameSite=None` cookies without `Secure`.
- Never automatically link a social SSO login (e.g., Google/GitHub) to an existing account via email unless the identity provider guarantees the email is verified.
- Ensure SAML parsers strictly validate the signature against the specific XML node containing the assertion, rejecting XML signature wrapping attacks.
- Store the OAuth state parameter in a secure, HttpOnly, SameSite=Lax cookie rather than localStorage to prevent XSS exfiltration.
- Allow a bounded TOTP time-step tolerance, typically one 30-second step on either side, so small device-clock drift does not reject legitimate codes; enforce replay protection separately.

