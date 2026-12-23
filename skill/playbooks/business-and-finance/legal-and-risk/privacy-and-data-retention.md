---
id: business-and-finance/legal-and-risk/privacy-and-data-retention
pillar: business-and-finance
subdomain: legal-and-risk
tags: [privacy, data-retention, pii, deletion, sub-processors]
file_types: ["*.html", "*.json", "*.yaml", "*privacy*", "*retention*"]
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

## Line-Level & Implementation Checks
- **Pre-Consent Tracker Firing**: Inspect HTML/tag-manager configs to verify `Meta`, `LinkedIn`, `TikTok`, and analytics pixels do NOT fire before explicit cookie consent in EU/UK regions.
- **Soft-Delete vs. Hard-Purge TTL**: Check DB schemas and retention jobs for `deleted_at` columns lacking a scheduled hard-delete/anonymization cron within the stated SLA (`30-90 days`).
- **Log & Error-Tracker PII Scrubbing**: Inspect logger middleware and `Sentry`/`Datadog` configs for PII scrubbing rules (`email`, `password`, `token`, `ssn`, `authorization` headers).
- **Session Replay Input Masking**: Verify session recording snippets (`FullStory`, `Hotjar`, `PostHog`) enforce `maskAllInputs: true` or explicit CSS masking on sensitive fields.
- **Sub-Processor List Parity**: Cross-check all third-party API keys/SDKs in `.env`/configs against the published privacy policy sub-processor table and notice window (`15-30 days`).
- **Tax/Billing Statutory Hold Carve-Out**: Confirm user-deletion scripts anonymize workspace PII while preserving legally required invoice/tax records (`5-7 years`).

## Verification Commands
```bash
# Scan configs and templates for tracking pixels, session replay masking, or unredacted log fields
rg -n "fbq\(|gtag\(|posthog|hotjar|fullstory|maskAllInputs|deleted_at|TBD|TODO" --glob "*.{html,tsx,js,ts,json,yaml,md}" . 2>/dev/null || true

# Check retention policy JSON/YAML for missing TTL values or open-ended 'indefinite' retention
rg -ni "retention|ttl_days|purge|indefinite|forever" --glob "*.{json,yaml,md}" . 2>/dev/null || true
```

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Data Retention Policy Ignoring Immutable Backup Erasure**: When a GDPR deletion workflow deletes rows from the primary database without a documented backup-expiration or tombstoning policy, restored backups resurrect erased user data; enforce bounded backup TTLs and post-restore deletion replay.
- **Erasure Requests Ignored in Immutable Backup Archives**: Deleting personal records only from primary databases while retaining unencrypted or unindexed copies in long-term backups risks resurrecting erased users during disaster recovery. Maintain a deletion tombstone log replayed after every restore and document finite backup expiration windows.
- **Incomplete GDPR Erasure Across Logs and Search Indexes**: Deleting a user row from the primary database on a GDPR erasure request while leaving PII in analytics logs or search indexes violates right-to-erasure obligations. Propagate deletion or cryptographic erasure to downstream stores and document backup TTLs.
- **Privacy Policies Claiming Retention Without Automated Deletion Jobs**: Publishing finite customer data retention periods in privacy notices without running automated expiration jobs leaves expired logs and inactive records accumulating indefinitely, creating regulatory misrepresentation risk. Pair every stated retention window with an audited TTL deletion workflow and dry-run verification report.
- Scrubbing personal records from primary database tables while leaving full request bodies, emails, or tokens inside observability logs defeats erasure requests and widens breach blast radius. Redact sensitive fields at the logger boundary and apply short rolling log retention windows.
- Embed jurisdiction-specific breach notification clocks (such as 72-hour regulatory reporting windows) and outside counsel contacts inside incident playbooks before an event occurs. Discovering strict legal timers mid-crisis invites costly reporting delays.
- Deleting user records only from primary databases overlooks encrypted backup snapshots that could resurrect erased data during a restore. Maintain a deletion tombstone log replayed after any backup recovery.
- Delivering privacy access archives as plain email attachments exposes sensitive records in inbox backups and mistyped addresses. Serve exports through expiring authenticated download links with identity verification.
- When user erasure deletes only live rows, restoring an older snapshot silently brings deleted personal data back online; maintain a separate deletion log and replay it automatically after any archive restore.
- When error handlers log full request payloads verbatim, emails and identifiers leak into long-retention log archives outside erasure workflows; redact sensitive fields before logging and cap debug log retention tightly.
- Executing user data-deletion requests only against the primary transactional database leaves copied personal identifiers inside data warehouses, backups, and search indexes beyond stated retention windows. Maintain a complete data-store inventory and trigger deletion cascades across every downstream replica.
- Deleting a user row only from the primary database while leaving copies in search indexes, analytics lakes, or long-lived backups leaves erasure requests incomplete; maintain a deletion manifest covering all secondary stores and document backup TTL expiry.
- Publish a verified, monitored contact address or automated self-serve export-and-delete portal inside privacy notices and confirm end-to-end processing within statutory 30-day response windows. Broken privacy inboxes trigger regulatory complaints rapidly.
- Pair live database deletion workflows with documented backup expiration TTLs and post-restore deletion replay logs. Promising immediate total erasure without aligning backup retention violates privacy disclosures and resurrects deleted records after restores.
- Deleting a user row from the primary database without documenting automated backup retention windows or tombstone replay scripts lets erased personal data resurrect silently during disaster recovery. Maintain an explicit backup-expiry SLA and replay deletion logs automatically after any point-in-time restore.
- Archiving raw application and access logs containing personal identifiers indefinitely violates storage-limitation principles and expands breach exposure. Assign automated TTL expiration policies per log class and scrub or pseudonymize identifiers at ingestion time.
- Shipping high-risk personal data processing features without a pre-launch impact assessment risks late privacy blocks and forced data purges. Require a brief DPIA gate whenever new sensitive fields are collected.
- Retaining raw access logs containing client IPs and emails indefinitely turns routine debugging buckets into high-liability privacy targets. Apply automated TTL expiry and mask personal fields at ingestion.
- When sales teams load live customer datasets during pilots prior to executing a signed data-processing agreement, regulatory obligations are violated immediately; require synthetic data in pilots until DPA sign-off completes.
- Loading third-party marketing trackers automatically on initial page load before recording consent violates opt-in rules even when a cookie banner is displayed; block non-essential scripts behind explicit consent state verification.
- Retaining raw application request logs forever with no automated expiry accumulates stale personal IP addresses and increases breach blast radius; enforce documented TTL lifecycle purge policies matched to operational debugging needs.
- Drafting formal retention schedules without automating database TTL cleanup turns stated privacy policies into unenforceable promises that expand breach risk. Wire scheduled deletion jobs with audit logs.
- Back every written data retention schedule with an automated scheduled purge job, dry-run audit log, and failure alert. Unenforced policy documents create silent compliance liability as expired personal records accumulate forever.
- Publishing formal privacy retention schedules while relying on manual database cleanup leaves expired personal logs accumulating indefinitely in violation of stated policy commitments. Automate lifecycle expiry policies and monitor purge-job completion metrics continuously.

- When fulfilling a right-to-erasure request, delete data from primary stores and also trigger notifications to downstream recipients and processors (Article 19) and, for publicly disclosed data, other controllers holding links or copies (Article 17(2)).
