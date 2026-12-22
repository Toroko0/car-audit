---
id: technology/software/infra-and-sre/networking-dns-and-tls
pillar: technology
subdomain: software
tags: [networking, dns, tls, certificates, ingress]
file_types: ["*nginx*", "*caddy*", "*envoy*", "*traefik*", "*haproxy*", "*ingress*"]
---
# Domain Playbook: Networking, DNS & TLS

*Covers: DNS records and TTLs, TLS termination and certificate rotation, reverse proxies/ingress, CORS/HSTS headers, mTLS, and IPv4/IPv6 dual-stack routing.*

## Map

- **DNS & Edge Layer**: A/AAAA/CNAME/TXT/CAA records, apex aliasing, DNSSEC, propagation TTLs, and CDN/WAF proxy modes.
- **TLS & Certificate Lifecycle**: ACME/Let's Encrypt auto-renewal, intermediate chain completeness, TLS 1.2/1.3 cipher suites, OCSP stapling, and mTLS client verification.
- **Proxy & Ingress Boundary**: Nginx/Envoy/Traefik/ALB `X-Forwarded-For`/`X-Forwarded-Proto` trust, body size limits, WebSocket upgrades, and idle timeouts.
- **Browser & Transport Policy**: HSTS (`Strict-Transport-Security`), CORS `Access-Control-Allow-Origin` + `Vary: Origin`, and HTTP/2/3 downgrade safety.

## Simulate

- **Certificate Expiry & Chain Probe**: Inspect served leaf + intermediate chain (`openssl s_client`); verify no missing intermediates and automated renewal triggers at `<= 30` days remaining.
- **DNS Cutover & TTL Drain**: Trace lowering TTL (`3600s -> 60s`) 24h before IP migration; verify both old and new backends stay healthy during dual-TTL overlap.
- **Header Spoofing & CORS Check**: Send forged `X-Forwarded-For: 127.0.0.1` and `Origin: https://untrusted.example.com` directly to origin/proxy; verify untrusted proxy headers are stripped and CORS never reflects arbitrary origins with `Allow-Credentials: true`.
- **Keepalive & Upstream Timeout Alignment**: Check proxy `proxy_read_timeout` vs upstream server `keepalive_timeout`; verify proxy timeout is shorter or cleanly handles `502`/`504` retries without race conditions.

## Typical Failures

| Anti-Pattern | Trigger / Symptom | Failure Mode |
| :--- | :--- | :--- |
| **Manual TLS Cert Renewal** | Cert expires on weekend or after owner leaves | Total HTTPS outage and browser security warnings |
| **Missing Intermediate CA Cert** | Works in desktop Chrome (cached), fails in curl/mobile | `SSLHandshakeException` on Android, Java, and Go clients |
| **Wildcard CORS + Credentials** | `Access-Control-Allow-Origin: *` or reflected `Origin` with `Credentials: true` | Cross-origin session theft from any malicious website |
| **Trusting Unstripped `X-Forwarded-For`** | Client spoofs `X-Forwarded-For` header to bypass IP ACL/rate limit | Auth/rate-limit bypass via single forged HTTP header |
| **Proxy Keepalive > Origin Keepalive** | Origin closes idle TCP socket while proxy sends next request | Intermittent `502 Bad Gateway` under moderate traffic |

## Edge Cases

- **HSTS `includeSubDomains` Lock-In**: Enabling `Strict-Transport-Security: max-age=31536000; includeSubDomains` breaks internal HTTP-only dev subdomains permanently in user browsers.
- **CNAME at Zone Apex**: Placing a `CNAME` at the root domain (`example.com`) violates DNS RFCs and breaks `MX`/`TXT` mail delivery; use `ALIAS`/`ANAME` or `A`/`AAAA`.
- **Split-Horizon DNS Hairpinning**: Internal services resolving public CDN IPs loop out through NAT gateways instead of hitting private VPC endpoints.
- **Missing `Vary: Origin` on CDN**: CDN caches a CORS response for `app.example.com` and serves it to `admin.example.com`, breaking preflight/fetch.

## Personas

- **Mobile API Client**: Rejects incomplete TLS chains that desktop browsers silently paper over via AIA fetching.
- **Header-Spoofing Attacker**: Sends `X-Forwarded-For: 10.0.0.1` and `X-Original-URL: /admin` to test proxy trust boundaries.
- **DNS Migration Operator**: Cuts over production traffic without pre-lowering TTLs, stranding 20% of users on dead IPs for hours.
- **IPv6-Only Reviewer**: Tests app/API connectivity on NAT64/DNS64 mobile networks where hardcoded IPv4 literals fail.

## Line-Level & Implementation Checks

- **TLS protocol & cipher floor**: Verify Nginx/Envoy/ALB configs enforce `TLSv1.2`/`TLSv1.3` (never SSLv3, TLS 1.0/1.1) and redirect `http://` -> `https://` (`301`/`308`).
- **Proxy header sanitization**: Confirm reverse proxies overwrite (not append) `X-Real-IP` / `X-Forwarded-Proto` from untrusted clients and restrict `set_real_ip_from` to known proxy CIDRs.
- **CORS & HSTS precision**: Flag reflected `Origin` headers without an exact allowlist, `Access-Control-Allow-Origin: *` paired with `Allow-Credentials: true`, and missing `Vary: Origin`.
- **Buffer & timeout bounds**: Check `client_max_body_size`, `proxy_connect_timeout`, `proxy_read_timeout`, and WebSocket `Upgrade`/`Connection` headers are explicitly bounded.

## Verification Commands

- `nginx -t 2>/dev/null || caddy validate --config Caddyfile 2>/dev/null || true` — validates reverse proxy syntax and TLS config.
- `openssl s_client -connect example.com:443 -servername example.com </dev/null 2>/dev/null | openssl x509 -noout -dates -issuer` — checks live TLS chain and expiry.
- `dig +short A AAAA CAA example.com 2>/dev/null || true` — verifies DNS A/AAAA dual-stack and CAA issuance restrictions.

## Learned Edge Cases

*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Sticky Session Imbalance**: Avoid sticky sessions (session affinity) in load balancers; they defeat auto-scaling and cause severe traffic imbalances.
- **Thundering Herd on Startup**: Implement warm-up periods or slow-start load balancing algorithms so new instances are not immediately crushed by traffic.
- **Uneven Round-Robin**: Use least-connections or exponentially weighted moving average (EWMA) routing instead of round-robin for workloads with varying response times.
- **Failed Cert Rotation**: Automate mTLS certificate rotation and ensure the infrastructure supports overlapping validity periods to prevent immediate connection drops.
- **Missing Certificate Revocation**: Implement OCSP stapling or active CRL (Certificate Revocation List) checks to ensure compromised mTLS client certificates are immediately rejected.
- **Massive Trust Bundle**: Keep TLS trust bundles small by relying on intermediate CAs; passing a massive list of allowed client certificates directly in the handshake increases latency and overhead.
- **DNS CNAME at zone apex breaks MX and TXT records**: Placing a `CNAME` record at the DNS zone apex (`example.com`) violates RFC 1034 because `CNAME` cannot coexist with `SOA`, `NS`, `MX`, or `TXT` records, breaking email and domain verification. Use `ALIAS`/`ANAME` flattening or apex `A`/`AAAA` records instead.
- **DNS CNAME Subdomain Takeover**: Promptly prune dangling DNS CNAME records pointing to decommissioned third-party cloud SaaS endpoints to prevent malicious subdomain takeover attacks.
- **Infinite DNS Caching Routes Traffic to Stale Cloud IPs**: Long-lived runtimes with infinite DNS caching (`networkaddress.cache.ttl=-1`) continue sending requests to terminated load-balancer or pod IPs after blue-green swaps or failovers. Configure a bounded DNS TTL (30-60s) and refresh pooled connections.
- **DNS Negative Caching (NXDOMAIN) Delays Newly Provisioned Services**: Querying a newly provisioned subdomain before DNS propagation completes caches an `NXDOMAIN` negative response in recursive resolvers for the SOA `MINIMUM` TTL (often 1-24 hours). Avoid pre-provisioning health checks against uncreated DNS records and keep SOA negative TTLs low (60-300s).
- **HSTS Missing Preload Header**: Configure HTTP Strict Transport Security (HSTS) with `includeSubDomains` and `preload` directives on web servers to secure initial HTTP connections against SSL stripping attacks.
- **Kubernetes Ingress TLS SNI Passthrough Routing Failure**: Routing encrypted TLS traffic directly to backend pods using NGINX Ingress without enabling ssl-passthrough terminates TLS at the ingress controller. Enable ssl-passthrough on ingress controllers requiring end-to-end TLS encryption.
- Expired TLS certificates cause unexpected production downtime and client trust errors; automate pre-expiration certificate rotation monitoring.
- Automate TLS certificate renewals using ACME protocol clients to prevent expired certificate outages.
- Promptly prune dangling CNAME records pointing to decommissioned third-party cloud resources.
- Configure HTTP Strict Transport Security with preload directives to secure initial connections.
- Globally setting cleartextTrafficPermitted="true" in
- Terminating TLS at Nginx or a load balancer without forwarding `Host`, `X-Forwarded-For`, and `X-Forwarded-Proto` causes upstream apps to see HTTP instead of HTTPS and generate broken redirect URLs. Set those headers explicitly in `proxy_set_header`.
- Defining any `proxy_set_header` directive inside an Nginx `location` block silently drops all `proxy_set_header` directives inherited from `http` or `server` blocks. Repeat all required `proxy_set_header` directives in that `location` block or use a shared `include` file.
- Catching CancellationException generically in a Retrofit suspend function call breaks Kotlin coroutine structured concurrency. Fix: Always rethrow CancellationException when catching generic Exception or Throwable in coroutine blocks.
- Querying a new service hostname before DNS propagation completes causes recursive resolvers to cache the NXDOMAIN response for the zone SOA minimum TTL. Pre-provision DNS records before traffic cutover and keep SOA negative-caching TTL low during migrations.
- Configuring a web server or load balancer with only the leaf certificate instead of the full certificate chain (`fullchain.pem`) passes desktop browser checks (which cache intermediates) but fails with `unable to verify the first certificate` in `curl`, Node.js, and mobile clients. Always serve the complete leaf-plus-intermediate chain.
- Automate TLS certificate renewal and deployment using ACME protocol clients rather than relying on manual calendar reminders to prevent expired certificate outages.
- Updating DNS A or CNAME records directly while long legacy TTLs remain active traps caching resolvers on retired hosts for hours after cutover. Lower TTL ahead of the window and restore it after stabilization.
- Updating DNS A or CNAME records during a production migration while keeping long 24-hour TTL values leaves resolvers pinned to the decommissioned host long after cutover. Lower TTL ahead of migration by at least the prior TTL window and restore normal TTL once traffic stabilizes.
- When verifying a new hostname before propagation completes, resolvers cache the missing NXDOMAIN answer for the zone SOA minimum TTL; create records before cutover checks and keep negative TTL conservative.
- Pair every automated certificate renewal job with a verified reload hook and an external expiry probe against the live TLS endpoint. Updating certificate files on disk without reloading the reverse proxy leaves the old certificate served in memory until an outage occurs.
- Issuing TLS certificates manually and dropping reminders in a personal calendar inevitably results in expired production endpoints when owners rotate off teams. Automate ACME certificate issuance and renewal with monitoring alerts firing at least thirty days ahead of expiry.

