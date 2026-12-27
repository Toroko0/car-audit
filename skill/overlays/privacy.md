# Overlay: Privacy

*Cross-cutting risk overlay — budget-ranked alongside matched primary rules (up to 4 overlays).*

## Triggers
`pii`, `email`, `phone`, `address`, `ssn`, `dob`, `gdpr`, `ccpa`, `hipaa`, `consent`, `retention`, `erasure`, `delete account`, `export`, `analytics`, `telemetry`, `log`, `audit log`, `tenant`, `encrypt`, `personal`.

## Adversarial Checks
1. **PII in Logs, URLs & Analytics:** Confirm emails, names, tokens, IPs, and request/response bodies are redacted before structured logging, crash reporters, analytics events, and `GET` query strings.
2. **Retention & Erasure Cascades (GDPR / CCPA):** Trace user deletion and TTL expiry across primary DB tables, search indexes, object storage, caches, backups, and 3rd-party webhooks to prevent zombie records or broken FKs.
3. **Unencrypted Sensitive Storage:** Verify sensitive data (credentials, financial/health attributes, government IDs, exports) is encrypted in transit and at rest with scoped access keys and excluded from unencrypted client caches.
4. **Over-Broad Collection & Projection:** Flag wildcard row queries, full-model API serializers, and telemetry payloads that collect or return fields beyond the caller's role or user consent scope.
5. **Cross-Tenant Leakage:** Confirm multi-tenant queries, shared Redis/CDN keys, search indexes, and async exports partition strictly by tenant identifier so one tenant cannot read or infer another's records.
6. **Verify & Guard Check:** Confirm serializer allowlists, log redactors, or RLS policies do not already block exposure, then trace a synthetic PII marker across endpoints, logs, analytics, and erasure (`OBSERVED`/`INFERRED`).
