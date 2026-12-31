---
id: knowledge-and-communication/writing-and-comms/incident-communications-and-status-pages
pillar: knowledge-and-communication
subdomain: writing-and-comms
tags: ["incident-comms", "status-page", "customer-apology", "outage-updates", "stakeholder-cadence"]
file_types: ["*.md", "*.txt", "*.html", "*status*", "*incident*", "*outage*", "*comms*"]
---
# Domain Playbook: Incident Communications & Status Pages

*Covers: External customer-facing status page updates, severity-tied update cadences, internal vs external messaging separation, safe speculation controls, support/field briefing syncs, post-incident customer RCA notices, and SLA/credit communication hygiene.*

## Map
- Inventory every outbound channel during an incident: public status page, in-app banner, email/SMS subscribers, enterprise account managers, social feeds, and support macros.
- Check severity-to-cadence SLAs (e.g., initial post within 15 min for Sev-1, recurring updates every 30–60 min even with "no change").
- Identify who drafts, who approves (without creating a legal bottleneck during live mitigation), and who publishes updates.
- Verify pre-approved templates cover Investigating, Identified, Monitoring, Resolved, and Post-Incident Summary states.

## Simulate
1. **Stalled Root-Cause Investigation (Zero News for 90 Min)**:
   - Simulate a Sev-1 outage where engineers still lack a confirmed root cause 90 minutes in. Without a mandatory heartbeat update ("still investigating, next update at HH:MM UTC"), customers assume abandonment and flood support queues and social media.
2. **Premature "All Clear" Before Cache / Queue Drain**:
   - Post "Resolved" the instant the primary deploy rolls back while retry backlogs and edge caches still fail for 20% of users. Reopening an incident destroys credibility far faster than keeping status at "Monitoring."
3. **Internal Jargon / Speculative Blame Leak**:
   - Draft an update by copy-pasting internal Slack triage messages referencing vendor names, raw stack traces, customer IDs, or guesses about root cause. External readers misquote speculation as official findings, creating legal and trust fallout.
4. **Channel Drift Across Support & Status Page**:
   - Update the public status page while leaving enterprise CSMs and frontline support with stale templates. Customers receive contradictory ETAs from two official channels during the same outage.

## Line-Level & Implementation Checks
- **Concrete Scope, Impact & Workaround**: Confirm every update states *who* is affected (region/plan/feature), *what* symptom users see, *whether* data integrity is impacted, and any safe workaround.
- **Explicit UTC Next-Update Timestamp**: Verify every non-terminal update commits to an exact next-update time (e.g., `14:30 UTC`), never vague phrases like "shortly" or "soon."
- **No Speculation or Internal Secrets**: Check outbound copy strips raw internal hostnames, stack traces, unverified third-party blame, and unredacted tenant identifiers.
- **Pre-Clearance & Dual-Track Approval**: Confirm live status updates use pre-approved factual templates for speed, reserving legal/exec sign-off for post-incident customer RCA letters and SLA/credit notices.

## Verification Commands
```bash
# Scan status/incident templates for vague ETAs, blaming language, or missing UTC timestamps
rg -ni "(shortly|soon|asap|human error|vendor fault|definitely fixed|TBD|TODO)" *status* *incident* *outage* *comms* *.md 2>/dev/null || true
```

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| **Radio silence during triage** | No status update posted while root cause remains unknown | Customers assume neglect, swarm support desks, and escalate publicly |
| **Vague ETA promises** | Update says "back shortly" or "fixed in 10 minutes" repeatedly | Missed informal ETAs compound anger and erode operational trust |
| **Premature Resolved banner** | Status flips to green before async queues and retries drain | Users hit lingering errors after "all clear," triggering a second panic |
| **Internal triage jargon leak** | Status copy exposes pod names, stack traces, or speculative blame | Customers cannot tell if their data is affected, and guesses become headlines |
| **Unaligned omnichannel messaging** | Status page, email blast, and support replies give different facts | Contradictory guidance multiplies escalations and enterprise distrust |
| **Copy-pasted boilerplate apology** | Post-incident notice omits concrete timeline and preventive fixes | Reads as hollow PR spin and fails enterprise vendor-risk reviews |

## Edge Cases
- **Status Page Hosted on Affected Infrastructure**: Hosting the public status page on the same cloud region, DNS zone, or auth provider as the production app guarantees the status page dies exactly when customers need it most; isolate it on an independent provider and domain.
- **Notification Fatigue / Unsubscribed Ops**: Firing SMS/email alerts for minor cosmetic bugs trains customers to mute status notifications, leaving them blind during a genuine Sev-1 outage; reserve push broadcasts for customer-impacting degradation.
- **Timezone Ambiguity in Scheduled Maintenance**: Posting maintenance windows in local HQ time without UTC + duration causes global customers to miss cutovers or mistake planned downtime for an unannounced outage.
- **Legal Silence Trap on Data Incidents**: Waiting days for exhaustive legal review before issuing even a factual holding statement turns a contained security/data incident into a major trust crisis; send a vetted factual acknowledgment early with clear scope of what is known vs still under review.

## Personas
- **Affected Customer / Admin**: Wants honest impact scope, whether data is safe, a workaround if one exists, and a reliable timestamp for the next update.
- **Communications Lead / Support Manager**: Keeps status page, CSMs, and frontline macros synchronized on a strict cadence so one voice speaks externally.
- **Incident Commander**: Supplies concise verified facts at each checkpoint without pulling responders off mitigation to wordsmith PR copy.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- When an incident status page omits an explicit next-update UTC timestamp during prolonged triage, customers interpret silence as abandonment and flood support queues; post a scheduled heartbeat update every 30–60 minutes even when status is unchanged.
- When a team posts "Resolved" the moment a primary fix deploys before background queues and edge caches drain, lingering errors spark a second wave of distrust; hold status in "Monitoring" until synthetic probes and backlog depth return to baseline.
- When public status pages share DNS, cloud region, or authentication dependencies with the main product, an outage silences the very channel meant to inform users; host status communications on an isolated third-party domain and provider.
- When live outage updates wait for full legal wordsmithing before acknowledging visible downtime, speculation fills the vacuum; use pre-approved factual templates for initial acknowledgment and reserve formal review for the post-incident RCA letter.
- When status pages, support macros, and social channels publish unsynchronized facts during a major outage, contradictory guidance erodes trust and multiplies escalations; route every external channel through a single timestamped update bulletin owned by the comms lead.
- When scheduled maintenance banners post times solely in HQ local time without duration or UTC offset, global customers mistake planned downtime for an unannounced outage; state every maintenance window in ISO-8601 UTC with expected duration and user impact.
- When outage updates disclose raw internal customer IDs, support ticket URLs, or unredacted error payloads copied straight from triage channels, unrelated tenants see sensitive metadata on a public page; sanitize every external post against a PII and tenant-data checklist before publishing.
