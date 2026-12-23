---
id: business-and-finance/legal-and-risk/compliance-readiness-soc2-gdpr
pillar: business-and-finance
subdomain: legal-and-risk
tags: [compliance, soc2, gdpr, controls, audit-readiness]
file_types: ["*.xlsx", "*.yaml", "*.json", "*policy*", "*soc2*", "*gdpr*"]
---
# Domain Playbook: Compliance Readiness (SOC2/GDPR)

*Covers: Operational readiness audits for SOC 2 Type I/II, ISO 27001, GDPR/CCPA control matrices, and security questionnaires (operational readiness check, not formal certification or legal advice).*

## Map
1. **System & Scope Boundary**: Define exact production repos, cloud accounts, corporate endpoints, and data stores in scope vs. isolated out-of-scope sandboxes.
2. **Control-to-Evidence Mapping**: Pair every written policy claim (MFA, least privilege, change management, vulnerability patching, backups) with automated, timestamped operational evidence.
3. **Human & Lifecycle Controls**: Trace onboarding background checks, security training, quarterly access reviews, and `< 24h` offboarding revocation across IdP, GitHub, AWS, and SaaS tools.
4. **Incident & Breach Clock**: Map severity triage, evidence preservation, and statutory/contractual notification timelines (`24-72 hours` GDPR/DPA clocks).

## Simulate
1. **Type II Observation Window Reality Check**: Verify controls actually operated continuously across the `3-12 month` audit period — not backfilled in Week 11 before auditor sampling:
   - Sample `5` merged production PRs from 4 months ago: do all 5 show independent peer review + CI pass (no self-merged `admin` bypasses)?
   - Sample `3` departed employees/contractors: were Okta, GitHub, AWS, and VPN tokens revoked within SLA (`<= 24h`)?
2. **Backup Restore Drill Proof**: An automated snapshot log is NOT restore evidence; verify at least one dated, signed restore test log verifying RPO/RTO integrity within last 6-12 months.
3. **72-Hour Breach Simulation**: Walk an unauthorized S3/API read discovered Friday at 18:00 UTC; verify who owns forensics, customer list extraction, and legal counsel escalation before the `72h` regulator/DPA clock expires.
4. **DSAR & Data-Map Verification**: Run a mock Subject Access / Deletion request; verify it completes within `30 days` without manual engineer heroics across 12 disconnected SaaS silos.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| "Compliance Theater" Shelf Policies | Bought template policies never matched to ops | Auditor picks 3 random PRs/offboardings and issues exceptions |
| Admin Bypass on Prod Deploys | Founders/leads merge own PRs to `main` directly | Fails change-management control across entire observation period |
| Stale Orphaned Contractor Accounts | Ex-agency dev still has AWS/GitHub read access | Immediate SOC 2 exception + real breach vector |
| Backup Logs Without Restore Tests | "RDS snapshots run daily" with zero restore proof | Fails availability control; silent corrupted-backup risk |
| Unmonitored Compliance Dashboard | Vanta/Drata alerts red for 60 days ignored | Continuous monitoring breaks; Type II audit scope fails |
| Unrealistic 24h DPA Breach Promises | Signed enterprise DPAs promising 12-24h notice | Operations physically unable to triage in time; automatic breach |

## Edge Cases
- **Premature Audit Over-Scoping**: Including non-production marketing tools or legacy side-projects in SOC 2 scope doubles audit cost and exception surface unnecessarily.
- **Shared Corporate vs. BYOD Endpoints**: Allowing unmanaged personal laptops onto production VPN/SSH breaks endpoint encryption/MDM controls unless zero-trust bastion/VDI isolation is enforced.
- **Compliance Tooling vs. Actual Security**: Green checkbox dashboards that ignore `OWASP` appsec, SSRF, or hardcoded secrets give false confidence while failing real customer pen-tests.
- **Sub-Processor Chain Failures**: Claiming SOC 2 coverage while piping customer payloads into an unvetted beta API with zero DPA breaks vendor-management controls.

## Personas
- **External CPA Auditor**: Samples random dates across 9 months looking for exceptions between policy text and timestamped logs.
- **Enterprise CISO Reviewer**: Rejects Type I reports or generic "we take security seriously" answers on 200-row SIG questionnaires.
- **Rushed Startup CTO**: Uses admin privileges to hotfix prod on Sunday, accidentally invalidating change-control sampling.
- **Privacy/Legal Counsel**: Owns statutory breach-notification thresholds and formal regulatory determinations.

## Line-Level & Implementation Checks
- **Policy-to-Evidence Timestamp Parity**: Verify every control row in the SOC 2/GDPR matrix links to an automated, timestamped artifact (PR approval log, IAM export, restore test log) rather than static `"TBD"` or `"Manual"` placeholders.
- **Change-Management Branch Protection**: Check repo/CI configs for `require_pull_request_reviews`, `dismiss_stale_reviews`, and zero admin-bypass merges on `main`/`production`.
- **Offboarding SLA Consistency**: Compare HR/IT offboarding policy (`<= 24 hours`) against actual IdP/AWS/GitHub revocation timestamps and DPA breach-notice promises (`24h` vs. `72h`).
- **Backup Restore Proof Recency**: Confirm backup evidence logs include a dated restore verification (`RPO`/`RTO` passed) within the past `6-12 months`, not just snapshot creation logs.
- **Sub-Processor & DPA Alignment**: Cross-check production egress/API configs against the published sub-processor list to catch unvetted beta APIs or missing DPAs.
- **DSAR 30-Day End-to-End Trace**: Verify deletion/access runbooks cover every downstream store (DB, logs, CRM, analytics) within statutory `30-day` limits.

## Verification Commands
```bash
# Scan compliance policies and control matrices for incomplete TBD/TODO/placeholder entries
rg -n "TBD|TODO|FIXME|\[INSERT|placeholder" --glob "*.{md,csv,yaml,json}" . 2>/dev/null || true

# Check SOC 2 / GDPR control matrix CSV for rows missing an evidence_link or owner
python3 -c "import csv, sys; rows=list(csv.DictReader(open(sys.argv[1]))); bad=[r.get('control_id') for r in rows if not r.get('evidence_link') or not r.get('owner')]; print('Controls missing evidence/owner:', bad)" <target_file>

# Verify GitHub branch protection enforces PR reviews on main (requires gh CLI)
gh api repos/<owner>/<repo>/branches/main/protection --jq '{enforce_admins: .enforce_admins.enabled, required_reviews: .required_pull_request_reviews.required_approving_review_count}' 2>/dev/null || true
```

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **SOC2 Audit Relying on Manual Year-End Screenshots**: When compliance teams scramble to gather access-review and change-management screenshots only at year-end audit time, missing historical logs trigger Type II exceptions; automate continuous evidence collection throughout the audit window.
- **GDPR Right to be Forgotten Cascade**: Executing a GDPR 'Right to be Forgotten' deletion request on primary databases without cascading the deletion to analytical data lakes and raw S3 logs results in compliance failure. Fix: Implement a unified deletion orchestration service that cascades user ID purges across transactional DBs, data warehouses, and immutable log archives.
- **GPL Viral Contamination**: Statically linking or directly embedding a GPL-licensed library into a proprietary closed-source application triggers the viral clause, legally requiring the entire project to be open-sourced. Fix: Replace GPL components with permissive licenses (MIT/Apache 2.0) or isolate them behind an API boundary as a separate service.
- **Cross-Border EU Data Transfers Without Valid SCCs**: Routing EU personal data to non-EEA subprocessors without executed Standard Contractual Clauses or adequacy certification violates GDPR Chapter V. Execute current DPAs with SCCs for every cross-border subprocessor before onboarding.
- **End-of-Period Evidence Collection Failing SOC 2 Type II**: Gathering access-review and patching evidence only at the end of a SOC 2 Type II audit window fails to demonstrate continuous control operation across the observation period. Automate recurring evidence snapshots throughout the entire audit window.
- **SOC2 Audit Log Retention Backup Policy Gap**: When configuring cloud audit log storage for SOC 2 Type II compliance audits, retaining logs without enabling object immutability leaves logs vulnerable to unauthorized deletion; enforce Write Once Read Many policies on audit log buckets.
- **SOC 2 Evidence Collection Deferred Until Audit Week**: Waiting until the end of the observation period to manually screenshot access reviews, change tickets, and onboarding logs leaves missing historical artifacts that cause qualified audit opinions. Automate continuous evidence capture on a recurring schedule throughout the entire Type II window.
- **SOC2 Unauthorized Prod Access**: Allowing developers persistent, non-expiring SSH or direct database access to production environments violates SOC 2 Type II segregation of duties. Fix: Implement temporary, just-in-time (JIT) access grants with strict audit logging and mandatory peer approval for production access.
- Swapping cloud hosting, analytics, or AI inference vendors without notifying enterprise customers in advance breaches data-processing addendum notice windows and triggers urgent compliance freezes. Maintain a live public subprocessor list with email subscription alerts and advance object windows.
- Terminating an employee with cause but failing to process the HR paperwork before the 1-year equity cliff date accidentally triggers a massive stock vesting event. Fix: Enforce a strict HR SLA requiring all termination events to be legally executed and entered into the equity management portal within 24 hours of the decision.
- Merging open-source PRs from external developers without a signed Contributor License Agreement (CLA) exposes the company to future copyright and patent infringement claims. Fix: Implement an automated CI/CD check (like CLA Assistant) that blocks PR merges until the author cryptographically signs the CLA.
- Signing a B2B SaaS contract without logging the standard 60-day cancellation notice window into a central procurement calendar causes unintentional, expensive contract renewals. Fix: Centralize all vendor contracts in a contract management system (CMS) that fires automated alerts 90 days before any auto-renewal deadline.
- Collecting operational readiness screenshots cropped without visible system clocks, tenant identifiers, or active query filters causes auditors to reject them as unverifiable. Capture full-window evidence with UTC timestamps and reproducible export queries archived in immutable storage.
- Burying Reject All three clicks deep while highlighting Accept All creates dark-pattern consent friction flagged by privacy regulators. Present balanced top-level accept and reject controls equally.
- Verify that vendor data processing addendums specify advance written notice windows and objection rights before onboarding new sub-processors. Silent infrastructure swaps can route regulated customer data into unapproved jurisdictions overnight.
- Pre-selecting optional analytics or marketing consent checkboxes invalidates lawful opt-in under modern privacy statutes. Default non-essential toggles to unchecked and log explicit timestamped consent choices.
- Publishing a privacy policy without listing every third-party hosting, email, and analytics sub-processor forces slow back-and-forth security questionnaires during every enterprise deal. Maintain one live public sub-processor registry noting region, purpose, and advance change-notification terms.
- When periodic user access reviews pull only from the full-time employee directory, expired contractor and agency logins remain active; reconcile every privileged system against a unified active-identity roster including third parties.
- Performing periodic user access reviews without cross-referencing HR termination timestamps lets stale departed accounts slip past sign-off. Automate offboarding ticket reconciliation in every access audit.
- Waiting until audit month to gather access reviews, change logs, and onboarding checklists exposes months of missed control occurrences that cannot be remediated retroactively. Automate continuous evidence collection and run quarterly internal control checks year-round.
- When administrative audit logs live in the same writable database as application data, compromised roles can erase their own trail; stream security logs to an append-only archive with restricted deletion access.
- Documenting backup schedules without saving dated test-restore screenshots and verification notes triggers audit findings during availability control reviews. Run and archive a recovery drill ticket annually.
- Gathering access-review logs and change-ticket approvals only once a year right before auditor fieldwork misses broken controls across prior quarters; automate continuous evidence sampling with monthly control-owner sign-offs.
- Collect timestamped automated exports or immutable audit logs spanning the entire Type II observation window rather than relying on ad-hoc screenshots captured right before an audit. Auditors reject undated snapshots that cannot prove continuous operating effectiveness.
- Eliminate interactive password logins on service accounts by using short-lived tokens or scoped machine credentials with immutable audit logs. Exempted shared passwords become invisible blind spots during access audits.
- Filing vendor security reports at onboarding without tracking report period end dates fails annual third-party risk audits. Calendar annual bridge-letter or renewal requests for critical subprocessors.
- Integrating new analytics or hosting vendors in production without updating the public subprocessor registry violates notice clauses in customer DPAs; require legal registry sign-off and advance notice before routing personal data to a new vendor.
- Failing to subscribe to upstream vendor sub-processor change feeds leaves enterprise customers unnotified when new regional processors begin handling regulated data, breaching customer DPA obligations. Track vendor change feeds centrally and trigger internal review prior to effective dates.

- Trigger supervisory-authority breach notification workflows within 72 hours of awareness using phased updates when details are incomplete, and record every personal data breach (including non-notifiable ones) in an internal audit log with facts, effects, and remediation.
