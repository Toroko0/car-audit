---
id: operations-and-logistics/supply-and-delivery/crisis-comms-and-bcp
pillar: operations-and-logistics
subdomain: supply-and-delivery
tags: [bcp, crisis-comms, continuity, disaster-recovery, tabletop]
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

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Maintain an out-of-band crisis kit (encrypted offline PDF + secondary non-SSO chat/bridge + verified phone roster) tested quarterly so an identity-provider outage never blocks recovery.
- Never publish "zero customer impact / no data compromised" assertions in early holding statements; state confirmed scope, active mitigations, and exact next update time (`T+2h`).
