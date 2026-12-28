---
id: business-and-finance/legal-and-risk/slas-and-vendor-agreements
pillar: business-and-finance
subdomain: legal-and-risk
tags: [sla, vendor-agreements, uptime, exit-rights, liability]
file_types: ["*.docx", "*sla*", "*vendor*", "*msa*"]
---
# Domain Playbook: SLAs & Vendor Agreements

*Covers: Operational and contract-clarity audits of SaaS Service Level Agreements (both customer-facing and upstream vendor contracts) (not formal legal advice; escalate liability/indemnity/remedy terms to qualified counsel).*

## Map
1. **Availability & Measurement Definition**: Verify exact uptime formula `(Total_Minutes - Unplanned_Downtime) / Total_Minutes`, excluded maintenance windows, and whether measurement comes from public status checks or tenant-scoped telemetry.
2. **Response vs. Resolution SLAs**: Separate acknowledgment time (`Sev-1: 15 min`) from hard resolution commitments, and verify support coverage hours (`24x7` vs. `9-5 M-F`).
3. **Remedy & Credit Mechanics**: Map credit tiers (`99.9% -> 10%`), claim submission windows (`15-30 days`), credit caps, and chronic-failure termination rights.
4. **Upstream Dependency & Exit Rights**: Check whether *your* promised customer SLA exceeds *your upstream vendor's* SLA (AWS/LLM/Auth) and verify data export + price-cap protections at renewal.

## Simulate
1. **SLA Uptime Math Reality Check**: Convert percentages into real monthly downtime budgets:
   - `99.9%` = `43.8 min/mo`; `99.95%` = `21.9 min/mo`; `99.99%` = `4.38 min/mo`.
   - Flag if a single-region startup with manual DB failover promises `99.99%` (`4.38 min/mo`) — a single bad deploy or 10-minute migration breaches the SLA!
2. **Upstream SLA Inversion Stress**: Suppose your SaaS depends synchronously on an AI API promising `99.5%` (`3.65 hours` downtime/mo) with no fallback, while you sign an enterprise customer SLA for `99.95%` (`21.9 min/mo`) + cash refund + termination trigger — you have created an unhedged contract trap.
3. **Renewal Price-Escalator & Exit Audit**: Trace a vendor agreement at Month 11: check auto-renew opt-out notice (`60-90 days`?), uncapped renewal uplift (`+25%` surprise hike?), and post-termination data-retrieval window (`30 days` in usable format).
4. **Credit-Claim Friction Test**: Walk how a customer claims an SLA credit; requiring formal notarized logs within 5 days for a `$12` credit creates customer fury; alternatively, giving `100%` uncapped cash refunds for a 15-minute blip breaks cash flow.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Promising 99.99% on Single-Region Stack | Marketing/sales pastes "4 nines" into enterprise MSA | Routine 10-minute outage triggers chronic-breach termination |
| Upstream-Downstream SLA Mismatch | Promising 99.9% when critical API offers 99.0% | Vendor outage leaves you exposed with zero upstream recovery |
| Uncapped Auto-Renew Uplifts | Vendor contract allows arbitrary Year-2 price hikes | Once deeply integrated, customer faces 40% hostage renewal |
| Confusion of Response vs. Fix Time | "2-hour SLA" interpreted by buyer as bug fixed in 2h | Escalations and breach claims during complex Sev-1 incidents |
| Zero Exit / Portability Window | Vendor deletes or locks data immediately on day 1 post-term | Switching becomes operational catastrophe; lost audit records |
| Unbounded Scheduled Maintenance | "Maintenance windows excluded" without notice/cap | Vendor runs 6-hour daytime outages claiming 100% SLA |

## Edge Cases
- **Degraded Latency vs. Total Outage**: API returning `HTTP 200` after 28 seconds or `15%` error rate breaks customer workflows even if synthetic `/health` ping stays green; define error-budget / p99 degradation rules clearly.
- **Tenant-Isolated Incident Blindness**: One customer's shard dies for 3 hours while global status page stays green (`99.9%` aggregate); define per-tenant uptime measurement cleanly.
- **Force Majeure & Cloud-Provider Blame**: Blanket disclaimers excluding "any third-party cloud outage" nullify the SLA value for enterprise buyers unless shared-responsibility boundaries are explicit.
- **Chronic SLA Breach Trigger**: Three consecutive months under `99.5%` triggering penalty-free termination protects buyers from perpetually failing vendors earning cheap 10% credits.

## Personas
- **Enterprise Reliability Buyer**: Checks whether `99.9%` excludes 4-hour Sunday maintenance and checks chronic termination rights.
- **Overpromising Sales Rep**: Agrees to `99.99%` uptime and 1-hour resolution SLA to win a `$40k` deal without engineering sign-off.
- **Lock-In Vendor Renewal Rep**: Uses a 90-day auto-renewal window and 30% uplift clause once migration off the tool takes 6 months.
- **Legal Counsel Reviewer**: Reviews indemnification, consequential damages exclusions, and exclusive-remedy wording.

## Line-Level & Implementation Checks
- **Uptime Formula & Downtime Budget**: Verify the SLA uptime percentage matches infrastructure capability (`99.9%` = `43.8m/mo`, `99.95%` = `21.9m/mo`, `99.99%` = `4.38m/mo`) and explicitly defines scheduled maintenance notice and caps.
- **Upstream-Downstream SLA Inversion**: Compare your customer SLA uptime promise against critical synchronous upstream vendor SLAs (AWS, LLM API, Auth) to flag any unhedged gap.
- **Response vs. Resolution Ambiguity**: Check severity tables to confirm `Response Time` (acknowledgment) is distinct from `Resolution Time` (fix) and specifies `24x7` vs. `business hours`.
- **Credit Cap & Exclusive Remedy**: Verify SLA credits are capped (e.g., `<= 25-30%` of monthly fee), state a clear claim window (`15-30 days`), and specify whether credits are the sole and exclusive remedy.
- **Auto-Renew Notice & Price-Cap Clause**: Check vendor contracts for opt-out notice windows (`30-90 days` before renewal) and annual uplift caps (`<= 3-7%`) vs. uncapped renewal pricing.
- **Post-Termination Data Export Window**: Verify exit clauses grant `>= 30 days` post-termination to export customer data in a standard machine-readable format (`CSV`/`JSON`).

## Verification Commands
```bash
# Scan SLA/MSA markdown or extracted contract text for ambiguous day/hour units, TBD markers, or uncapped remedies
rg -ni "99\.9|business days|calendar days|sole and exclusive|unlimited|auto-renew|TBD|TODO" --glob "*.{md,txt}" . 2>/dev/null || true

# Extract text from PDF/DOCX vendor agreements and search for notice periods and uplift caps
python3 -c "import subprocess, sys; txt=subprocess.check_output(['pdftotext', sys.argv[1], '-']).decode(); import re; print(re.findall(r'.{0,60}(?:notice|uplift|99\.\d+|credit|terminat).{0,60}', txt, re.I)[:15])" <target_file>
```

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Vendor SLA Offering Tiny Fee Credits Without Termination Right**: When a critical SaaS SLA caps remedies at 10 percent monthly fee credits without a chronic-outage termination trigger, buyers stay locked into failing vendors; include a no-penalty termination right after repeated SLA breaches.
- **Customer SLA Exceeding Upstream Vendor Guarantees**: Committing to a 99.99 percent customer SLA while depending on a single upstream vendor with a 99.9 percent SLA creates an unhedgeable penalty gap. Align customer SLA tiers with upstream guarantees or engineer multi-provider failover.
- **Vendor SLA Credits Capped Below Operational Impact**: Accepting vendor SLA clauses that define service credits as the sole and exclusive remedy while excluding unannounced emergency maintenance removes termination rights during chronic outages. Negotiate explicit chronic-failure termination triggers and clear advance-notice windows for maintenance.
- **Vendor Contracts Missing Data Portability and Exit Assistance**: Signing core SaaS agreements without guaranteed machine-readable export formats and post-termination transition windows locks operational data hostage if switching vendors later. Negotiate explicit exit-assistance SLAs, open export schemas, and defined data deletion certificates after migration completes.
- Measuring service availability solely as a global average hides severe multi-hour regional outages affecting all customers in one country behind healthy traffic elsewhere. Negotiate per-region availability commitments and clear synthetic probe definitions aligned with real user paths.
- Negotiate a termination-for-cause right triggered by repeated SLA breaches inside enterprise vendor agreements rather than accepting small service credits as the sole and exclusive remedy. Credits never compensate for ongoing customer trust losses during chronic downtime.
- Accepting SLA service-credit terms that require submitting formal outage claim tickets within a few business days forces customers to forfeit remedies during post-incident recovery. Negotiate automated credit issuance or generous monthly claim windows backed by vendor telemetry.
- Accepting a vendor SLA that excludes scheduled maintenance from uptime calculations without capping monthly hours or mandating advance notice lets extended planned outages bypass service credits entirely. Negotiate explicit maintenance hour ceilings, off-peak windows, and notice minimums.
- Require automatic SLA credit calculation or at least a 30-day post-incident claim window rather than short five-day manual submission cutoffs. Short claim deadlines forfeit valid compensation while engineers are still finishing postmortems.
- When vendor SLAs exclude scheduled maintenance without capping hours or defining off-peak windows, extended downtime during business hours earns zero credits; cap monthly maintenance duration and require advance notice outside core traffic hours.
- Accepting broad maintenance exclusions with no advance notice cap lets vendors reclassify outages as planned downtime. Cap excluded maintenance hours per month and require advance written notice.
- When uptime commitments omit the measurement interval, an annual 99.9 percent allowance permits nearly nine hours of downtime in one burst; specify monthly rolling calculation windows and exact credit tiers.
- Defining contractual uptime targets without specifying the agreed synthetic monitor and calculation window produces conflicting outage counts during disputes. Name exact probe definitions and credit caps in the SLA.
- Accepting a supplier agreement that caps vendor damages at one month of fees while leaving customer indemnity exposure uncapped shifts catastrophic data-breach losses entirely onto the buyer. Negotiate mutual liability caps sized appropriately to risk with explicit carve-outs for confidentiality, IP infringement, and gross negligence.
- Log every auto-renewal cancellation cutoff date into a shared procurement calendar with reminders set 90 and 30 days prior to the notice window. Missed opt-out deadlines lock teams into unwanted full-year SaaS spend.
- Signing vendor agreements carrying ninety-day non-renewal notice windows without logging early calendar alerts locks companies into full extra years of unused seats after the cutoff passes silently. Track notice deadlines inside a centralized contract register firing reminders at 120 and 90 days prior.
- Filing annual SaaS order forms without calendaring early cancellation cutoffs locks unused seats in for another full billing year. Set renewal review alerts thirty days ahead of the opt-out deadline.
- Executing data processing agreements without a minimum advance notice window for new subprocessors prevents customers from objecting or migrating in time. Require written notice and an objection clause before onboarding.
- Accepting indefinite breach-reporting timelines from critical processors leaves insufficient window to evaluate risk and satisfy regulatory filing clocks. Negotiate concrete 24-to-48-hour initial notice terms.
- When SaaS agreements include 60- or 90-day non-renewal notice clauses tracked only in PDFs, unused tools renew silently for another full year; log cancellation deadlines in a central calendar with reminders 30 days earlier.
- Accepting broad uncapped indemnification clauses on standard SaaS contracts creates asymmetric downside far exceeding annual contract value. Negotiate reasonable super-caps tied to insurance limits and contract fees.
- Signing vendor SLAs that exclude scheduled maintenance, third-party outages, or DNS failures without cap limits leaves uptime guarantees largely unenforceable; negotiate bounded maintenance windows and clear incident credit claim timelines.
- Executing vendor contracts with security duties but no specific breach-notification hour limit leaves downstream teams missing statutory seventy-two-hour reporting deadlines; mandate prompt written notice within twenty-four hours of confirmed incidents.
- Signing a vendor SLA that excludes uncapped scheduled maintenance windows from uptime calculations allows frequent planned outages while reporting 99.9 percent availability. Negotiate explicit monthly maintenance-hour caps, advance notice requirements, and termination rights for chronic misses.
- When adopting a new third-party vendor that touches customer data without updating the subprocessor list ahead of time, enterprise DPA obligations break silently; maintain a subscribed changelog giving 15 to 30 days notice.

- When vendor SLAs allow unlimited or peak-hour scheduled maintenance excluded from uptime math, customers suffer recurring business-hours outages while dashboards report 99.95% compliance; cap monthly excluded maintenance hours and confine windows to agreed off-peak time zones with advance notice.
