---
id: operations-and-logistics/supply-and-delivery/crisis-comms-and-bcp
pillar: operations-and-logistics
subdomain: supply-and-delivery
tags: [bcp, crisis-comms, continuity, disaster-recovery, tabletop]
file_types: ["*bcp*", "*runbook*", "*crisis*"]
---
# Domain Playbook: Crisis Comms and BCP

*Covers: Business continuity plans (BCP), crisis communication trees, out-of-band failover, RTO/RPO targets, and tabletop exercises.*

## Map
- **Impact Tiers, RTO & RPO:** Verify every critical business function declares its Recovery Time Objective (max tolerable downtime) and Recovery Point Objective (max tolerable data loss), ranked Tier 0–2.
- **Out-of-Band Comms & Roster:** Confirm emergency contact tree, conference bridge, and BCP docs live *outside* primary corporate SSO/email/Slack so an identity or cloud outage doesn't blind responders.
- **Command Structure & Role Separation:** Separate Incident Commander (coordination), Technical/Ops Lead (remediation), and Comms Lead (customer/regulator/press updates)—never overload one person with all three.
- **Pre-Drafted Stakeholder Templates:** Verify pre-approved holding statements for customers, regulators (breach clocks!), employees, and media with clear fact-check gates before publishing.
- **Alternate Facility / Vendor Failover:** Map manual fallback procedures (pen-and-paper intake, backup payment processor, secondary warehouse/office) when primary systems drop for > 24 hours.

## Simulate
- **Primary-System-Down Blackout Drill:** Assume Google Workspace / Okta SSO / primary cloud region is 100% locked out (ransomware or provider outage): trace how the Incident Commander authenticates, contacts the crisis team, and opens the BCP playbook within `15 minutes`.
- **RTO vs. Real Recovery Math:** Sum actual steps to restore (`Detect (15m) + Assemble (15m) + Failover/Restore (90m) + Data Verify (45m) = 165m`). Flag any plan claiming `30-minute RTO` with manual database restores and 4 approval gates!
- **Regulatory Notification Clock Test:** Simulate a confirmed customer-PII security incident on Friday 18:00: verify Legal/Security alert path meets tight statutory windows (e.g., 72-hour GDPR notification) without waiting until Monday morning.
- **Manual Fallback Throughput Check:** Test the "paper/spreadsheet fallback" mode for 4 hours of normal customer volume: verify how manual orders/patient intakes get reconciled back into the main system after recovery without double-billing or lost records.
- **Tabletop Exercise Injection:** Run a 60-minute tabletop injecting 3 simultaneous surprises (key IC unreachable on flight, conflicting customer rumor on social media, secondary generator failure); verify backup delegates activate smoothly.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| BCP hosted inside primary SSO | Plan lives only in corporate Notion/Drive behind Okta | SSO outage or ransomware locks team out of their own recovery instructions |
| Fictionally short RTO targets | Executive slide says "RTO: 15 min"; backups take 6 hours | Crisis team misses commitments and loses stakeholder trust immediately |
| Unapproved premature comms | Ops or CEO tweets "No data affected" at hour 1 | Forensics later reveals breach; public contradiction triggers regulatory/PR disaster |
| Stale emergency phone tree | 40% of listed numbers belong to ex-employees or old roles | Critical midnight escalation loops through disconnected voicemails |
| Untested manual fallback | Plan says "Switch to manual paper intake" with zero forms | Staff have no offline forms, pricing tables, or post-outage reconciliation IDs |
| Single-person IC + Comms overload | Engineering lead fixes outage while fielding CEO and press texts | Both remediation speed and external communication quality collapse |
| Paper-only "done" BCP | Plan written once 3 years ago for SOC 2 audit checkbox | Contacts, vendors, and architectures are obsolete; useless in real crisis |

## Edge Cases
- **Silent status-page contradiction:** Automated status page remains green while 60% of customers cannot log in via a regional ISP or third-party auth bug.
- **Ransomware / insider threat ambiguity:** Posting incident updates on public Slack/status channels tips off an active attacker still inside the environment.
- **Multi-region cascade / shared dependency:** Backup data center or secondary vendor shares the same underlying DNS provider or fiber hub as primary.
- **Power + cell tower exhaustion:** Extended 48-hour regional blackout drains cell tower backup batteries after 8 hours, breaking SMS 2FA and mobile alerts.
- **Post-crisis backlog tsunami:** Primary service restores, triggering 10x retry storms from queued mobile clients and manual fallback batches.

## Personas
- **Out-of-Band Incident Commander (02:00 AM):** Wakes up to total corporate SSO/Slack lockout; tests offline contacts, backup comms bridge, and escalation authority.
- **Crisis Comms / Legal Reviewer:** Balances speed against legal accuracy during incomplete facts; tests holding-statement templates and regulator clock triggers.
- **Frontline Branch / Warehouse Lead:** Runs manual fallback operations for 12 hours; tests offline forms, reconciliation IDs, and customer reassurance scripts.
- **Absent Primary Owner:** Unreachable on an international flight during the crisis; tests named deputy delegation and credential escrow.
- **External Auditor / Enterprise Buyer:** Reviews tabletop drill logs and RTO test timestamps; exposes untested paper plans.

## Line-Level & Implementation Checks
- **Summed Step RTO/RPO Realism:** Verify every Tier 0–2 function's stated `RTO` is `>= Detect + Assemble + Failover_Restore + Data_Verify` (flag 30-min RTO claims backed by manual restores).
- **Out-of-Band Access Independence:** Confirm BCP runbook, encrypted PDF, conference bridge, and emergency phone tree live *outside* primary corporate SSO/Okta/Slack.
- **Distinct Command Roles + Deputies:** Verify Incident Commander, Tech/Ops Lead, and Comms Lead are separate named people, each with at least one named backup.
- **Holding Statement Fact Discipline:** Check pre-drafted customer/press templates for zero premature `"no data compromised"` claims and an explicit next-update cadence (`T+2h`).
- **72-Hour Breach Clock Path:** Confirm Friday-evening / weekend escalation path reaches Legal & Security within statutory notification windows (e.g., 72h GDPR).
- **Manual Fallback Reconciliation IDs:** Verify offline paper/spreadsheet intake templates include unique transaction/reconciliation IDs to prevent double-billing on restore.

## Verification Commands
```bash
# Flag risky premature safety claims, SSO-locked links, or TBD items in BCP/crisis docs
rg -ni "TBD|TODO|no data (affected|compromised)|zero impact|notion\.so|okta" *bcp* *crisis* *runbook* *.md 2>/dev/null || true

# Verify emergency contact CSV has zero blank phone numbers or single-owner roles
python3 -c 'import csv,sys; r=list(csv.DictReader(open(sys.argv[1]))); bad=[x["role"] for x in r if not x.get("phone") or not x.get("backup_name")]; print("Incomplete BCP contacts:", bad)' <target_file>
```

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Maintain an out-of-band crisis kit (encrypted offline PDF + secondary non-SSO chat/bridge + verified phone roster) tested quarterly so an identity-provider outage never blocks recovery.
- Never publish "zero customer impact / no data compromised" assertions in early holding statements; state confirmed scope, active mitigations, and exact next update time (`T+2h`).
- **Business Continuity Plan Hosted Only Inside Primary SaaS**: Storing incident runbooks, emergency contact trees, and failover checklists exclusively inside the same cloud identity provider or wiki that goes down during a major outage blocks responders from coordinating recovery. Maintain encrypted offline or out-of-band copies updated on a quarterly drill schedule.
- **Crisis Comms Templates Drafted Only After Incident Starts**: Writing customer outage notices from scratch under peak incident pressure introduces contradictory ETAs, overly defensive phrasing, and legal review bottlenecks that delay transparency. Maintain pre-approved holding-statement templates for initial acknowledgment, periodic updates, and post-incident closure ready to fill immediately.
- **Business Continuity Plan Stored Only on Corporate Intranet**: When an incident escalation tree and vendor contact list live solely on corporate SSO wikis, an identity-provider outage locks responders out of recovery contacts; mirror out-of-band contact rosters offline and in external vaults.
- **BCP Runbooks Hosted Inside Primary Outage Domain**: Hosting business continuity plans and incident contact trees solely inside the primary SSO or chat workspace makes recovery instructions inaccessible during an identity or SaaS outage. Maintain an out-of-band offline copy and secondary alert channel.
- Running continuity drills with the primary incident commander and sole infrastructure lead participating masks hidden single-person knowledge bottlenecks until a real emergency hits during their vacation. Run drills with primary owners intentionally benched so backups execute recovery steps directly.
- When emergency contact trees live in infrequently updated spreadsheets, departed managers and changed phone numbers break crisis escalation; run quarterly tabletop pings verifying every primary and backup number.
- Maintain an out-of-band, offline-accessible emergency contact roster reviewed quarterly so responders can coordinate if primary chat or SSO systems go down. Storing crisis phone numbers solely inside the corporate intranet fails during identity-provider outages.
- Drafting annual business continuity plans without actually dialing emergency contact numbers leaves departed employees, disconnected phones, and wrong roles buried in the tree during real crises. Run lightweight semi-annual calldown drills to verify every contact entry.
- Keeping emergency vendor phone numbers and executive escalation trees strictly inside an internal intranet wiki makes them completely unreachable during the exact DNS or identity-provider outages when teams need them most. Mirror critical emergency contacts to an offline encrypted backup and out-of-band mobile channel.
- Treating a static continuity document as operational readiness misses broken backup links, outdated vendor contacts, and unpracticed handoffs. Run a timed tabletop or live failover exercise at least annually.
- Name both a primary incident commander and an explicit backup deputy on every crisis playbook so recovery leadership never stalls if the primary owner is unreachable. Single-name plans freeze early during critical minutes.
- Leaving disaster-recovery runbooks untested on paper hides expired credentials, missing permissions, and broken backup scripts until an actual outage strikes; run one scheduled live tabletop or failover drill each year.
- When external status pages depend on the same database, login provider, or hosting region as the core product, major outages silence customer updates too; host status communications on an independent provider with separate DNS.
- Execute at least one live technical failover or communication-tree ping test annually rather than relying strictly on slide-based tabletop walkthroughs. Unverified assumptions fail immediately when backup phone bridges or DNS records turn stale.
- When out-of-band emergency alert lists sit untested all year, outdated mobile numbers fail quietly during real outages; send a brief annual confirmation ping requiring one-tap acknowledgment from every responder.
- When incident bridges allow unlimited non-assigned observers to unmute and ask updates, responders lose focus during critical triage; restrict voice bridge access to active owners and route observers to a read-only status channel.
- When continuity documents sit unread after authoring, broken backup links and missing access rights remain invisible until an emergency; run a brief annual tabletop simulation using only the documented steps.
- Keeping emergency phone trees and escalation steps only inside the primary corporate workspace makes them unreachable during identity or SaaS outages. Maintain an out-of-band offline copy accessible to on-call leads.
- Publishing outage status pages and internal incident playbooks solely inside the same cloud region or workspace experiencing the outage blinds responders and customers during failures. Host status communication and emergency contact trees on an independent out-of-band provider.
- Hosting status pages and emergency alert tooling inside the same cloud region or DNS provider as production makes customer communication go dark during regional outages; run crisis communications on an independent provider and region.
- Prepare plain-language pre-approved templates for initial outage acknowledgment, periodic status updates, and resolution notices before incidents strike. Writing sensitive public notes from scratch under pressure delays updates for worried customers.
- Waiting until an active incident is completely resolved before writing customer communications leaves users refreshing status pages in silence and flooding support channels. Pre-author approved holding templates for acknowledging impact, update cadence, and workarounds before incidents occur.
- Letting multiple executives or engineers publish ad-hoc updates on social feeds during an active incident generates contradictory timelines and confusion; route all external updates through one designated communications lead.
- Holding status page updates until root cause is proven amplifies panic and floods support queues during protracted incidents. Post brief predictable interval updates stating active checks and next update time.
- Hosting public incident status pages on the exact same cloud cluster and DNS provider as production hides outage notices right when customers check most. Host status pages on an independent external provider.

- Derive system recovery time objectives (RTO) and recovery point objectives (RPO) directly from a Business Impact Analysis of operational and financial outage losses over time, and verify that backup frequency and restore drills actually meet those targets.
- When a continuity plan sends simultaneous outage notifications to all customers and staff through a single unthrottled SMS or email gateway, burst limits queue critical internal responders behind bulk updates. Tier notifications so on-call responders receive priority alerts on an isolated channel first.
