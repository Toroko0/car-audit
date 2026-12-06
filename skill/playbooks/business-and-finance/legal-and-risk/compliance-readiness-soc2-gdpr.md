---
id: business-and-finance/legal-and-risk/compliance-readiness-soc2-gdpr
pillar: business-and-finance
subdomain: legal-and-risk
tags: [compliance, soc2, gdpr, controls, audit-readiness]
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

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
