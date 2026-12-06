---
id: business-and-finance/legal-and-risk/privacy-and-data-retention
pillar: business-and-finance
subdomain: legal-and-risk
tags: [privacy, data-retention, pii, deletion, sub-processors]
---
# Domain Playbook: Privacy & Data Retention

*Covers: Structural operational audits of privacy policies, data-flow inventories, retention schedules, and deletion workflows (not formal legal advice; escalate jurisdictional interpretation to qualified privacy counsel).*

## Map
1. **PII & Telemetry Inventory**: Catalog every personal/sensitive field collected across forms, logs, session replays, analytics SDKs, and error trackers.
2. **Sub-Processor Chain**: List every third-party tool touching customer data (cloud host, LLM API, CRM, analytics, email) and verify alignment with published sub-processor disclosures.
3. **Retention & Deletion TTLs**: Map explicit time-to-live windows per data class (prod DB, backups, `S3` exports, `ELK`/log indices, support tickets) vs. open-ended "we keep logs."
4. **DSAR & Offboarding Path**: Trace customer deletion/export requests from UI trigger through async queues, caches, and backups.

## Simulate
1. **End-to-End Deletion Propagation Trace**: Trigger "Delete Account / Workspace" for a test user and inspect downstream stores at `T+24h` and `T+30d`:
   - Flag if PII survives indefinitely in Sentry/Datadog error logs, Stripe customer metadata, CRM contacts, or immutable 365-day snapshots without documented backup-purge cycle or tombstoning.
2. **Policy-vs-Code Parity Check**: Compare published privacy policy claims ("we do not sell or share PII with ad networks") against active marketing pixels (`Meta`, `LinkedIn`, `TikTok` tags firing before consent gate); flag mismatch immediately.
3. **Log & Support Ticket PII Leak Scan**: Inspect 20 sample application logs and support transcripts for unredacted emails, phone numbers, tokens, or payment fields.
4. **Cross-Border Transfer Gate**: Verify whether EU/UK customer data routes exclusively through documented transfer mechanisms (SCCs / regional buckets) rather than accidental US analytics mirrors.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| "Delete" = Soft-Delete Forever | `deleted_at` set while PII stays indefinitely | Violates stated retention limits; amplifies breach blast radius |
| Undisclosed Shadow Sub-Processors | PM drops new AI/analytics SDK without review | Breaks enterprise DPA promises and privacy policy disclosures |
| Unredacted Logs & Traces | Request bodies logged verbatim in observability | PII replicates across 5 log stores with 180-day retention |
| Pixel Firing Pre-Consent | Ad trackers fire on page load in EU regions | Contradicts cookie banner state; immediate audit failure |
| Indefinite Backup Paradox | 7-year raw DB snapshots clash with 30-day delete | Cannot honor deletion SLA without backup rotation or crypto-erase |
| Missing Statutory Hold Override | Auto-purge wipes tax/billing invoices prematurely | Conflicts with 5-7 year accounting/tax record obligations |

## Edge Cases
- **Multi-Tenant Shared Reports**: User A deletes account, but comments or audit logs inside Workspace B still display User A's full name/email unless anonymized (`Deleted User #123`).
- **Session Replay Tools**: Heatmaps and session recording scripts capture sensitive form inputs (passwords, SSNs, health fields) unless explicit CSS input-masking allowlists are enforced.
- **Children's / Regulated Data Leakage**: Free educational or consumer apps accidentally ingesting under-13/16 or HIPAA/PHI fields into generic marketing CRMs require immediate counsel escalation.
- **M&A / Sub-Processor Change Notice**: Customer DPAs often grant 15-30 days objection window before activating a new sub-processor; flipping a new vendor on Friday violates notice clauses.

## Personas
- **Enterprise Privacy Officer**: Cross-checks your live website network tab and sub-processor list against your DPA.
- **Data-Deletion Requester**: Verifies 30 days post-deletion that marketing emails, CRM records, and analytics profiles are actually gone.
- **Debug-Happy Engineer**: Logs full JSON payloads in production exceptions, leaking user emails into third-party log aggregators.
- **Privacy Counsel Escalation Gate**: Flags cross-border transfer, biometric/health data, or regulatory notification questions for qualified legal sign-off.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
