---
id: technology/software/backend/auth-and-sessions-part-2
pillar: technology
subdomain: backend
tags: [oauth2, jwt, rbac, sessions, authorization]
file_types: ["*.ts", "*.js", "*.py", "*.go", "*.java", "*.kt", "*.rb", "*.cs"]
---
# Domain Playbook: Auth And Sessions (Part 2)

*Covers: Additional edge cases overflowed from `auth-and-sessions.md`.*

## Map
- Identify modules, entry points, and configuration relevant to auth and sessions (part 2).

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
- Emitting `Set-Cookie` with `SameSite=None` without the `Secure` attribute causes modern browsers to silently reject the cookie, breaking cross-site OAuth or embedded iframe sessions. Always pair `SameSite=None` with `Secure` over HTTPS.

*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Passing untrusted `kid` header values directly into database queries or file system lookup functions during JWT public key resolution enables SQL injection or arbitrary file read attacks; sanitize `kid` input or restrict lookup to a strict in-memory key map.
- Reject JSON Web Tokens (JWTs) that omit the `exp` (expiration time) claim during validation to prevent the acceptance of never-expiring access tokens.
- Decoding JWTs without pinning an explicit allowlist of expected signing algorithms lets attackers tamper with the header alg field and forge unsigned tokens or confuse asymmetric keys with symmetric secrets. Enforce a single expected algorithm server-side during every token verification call.
- Verifying 6-digit TOTP codes against current time steps without recording recently used tokens within the time window permits replay attacks; store verified TOTP codes in a short-lived cache to enforce single-use verification.
- Omitting server-side validation of the OAuth state parameter on the authorization callback exposes users to login CSRF where an attacker binds their own account to the victim's browser session. Generate a cryptographically random state bound to the initiating session and verify it before exchanging the code.
- Omitting or skipping validation of the OAuth 2.0 `state` parameter on the authorization callback enables CSRF login-binding attacks. Generate a per-session cryptographic `state` token and verify exact equality on callback.
- Validating OAuth 2.0 `redirect_uri` parameters using loose domain prefix or wildcard pattern matching allows attackers to register domain variants and exfiltrate authorization codes; enforce exact string equality against pre-registered callback URLs.
- Fetching and caching OpenID Connect discovery documents based on user-supplied issuer URLs without strict domain allowlisting allows metadata spoofing and untrusted signing key injection; restrict dynamic issuer discovery to explicit trusted provider domains.
- Ensure the response time for password reset and account recovery endpoints is uniform regardless of account existence to prevent attackers from harvesting valid email addresses via timing side-channels.
- Imposing strict single-use refresh token rotation without a short atomic grace period causes legitimate concurrent mobile requests to trigger false-positive token family revocation; implement an atomic grace period where the previous refresh token returns the current valid token pair.
- Verifying SAML response signatures without validating the exact XPath location of the signed Assertion element allows attackers to inject unsigned cloned assertions that alter user identity claims; validate XPath structure and bind signature verification strictly to the evaluated assertion element.
- Updating user state to deactivated via SCIM API without synchronously revoking active OAuth access tokens and terminating session store entries leaves an unauthorized persistence window; trigger immediate session teardown and token denylisting upon SCIM deprovisioning calls.
- Issuing authentication cookies without HttpOnly, Secure, and appropriate SameSite flags exposes active sessions to script theft, plaintext downgrade interception, and cross-site request forgery. Set strict attribute defaults on every session cookie and verify response headers in automated tests.
- When configuring session authentication cookies, setting SameSite=Lax causes browsers to omit session cookies on top-level cross-site POST form submissions; use SameSite=Strict with CSRF tokens or handle top-level OAuth redirects explicitly.
- Explicitly rotate or regenerate the session identifier immediately upon successful authentication to prevent attackers from hijacking the account via a pre-seeded, known session ID.
- Retaining the existing anonymous or low-privilege session identifier after successful user authentication or role elevation allows an attacker who pre-seeded the session cookie to inherit elevated privileges; regenerate session IDs immediately upon authentication and privilege changes.
- Regenerate the session identifier after successful authentication or privilege elevation and invalidate the prior identifier so a known pre-authentication session cannot become an authenticated session.
- Storing step-up authentication state on long-lived session tokens without enforcing short action-scoped TTLs allows stale step-up flags to authorize privileged operations indefinitely; bind step-up verification to explicit operation tokens with a maximum 5-minute lifespan.
- When a token verifier trusts the alg header inside an untrusted JWT instead of enforcing an explicit server-side allowlist, attackers can forge none-algorithm or HMAC-confused tokens; pin expected algorithms in verifier options.

