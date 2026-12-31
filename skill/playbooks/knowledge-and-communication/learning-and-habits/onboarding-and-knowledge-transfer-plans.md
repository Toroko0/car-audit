---
id: knowledge-and-communication/learning-and-habits/onboarding-and-knowledge-transfer-plans
pillar: knowledge-and-communication
subdomain: learning-and-habits
tags: [onboarding, offboarding, knowledge-transfer, bus-factor, shadowing]
file_types: ["*.md", "*onboarding*", "*offboarding*", "*handover*", "*handoff*", "*kt*"]
---

# Domain Playbook: Onboarding & Knowledge Transfer Plans

*Covers: Role onboarding plans (30-60-90 day ramps), departing-owner offboarding and bus-factor mitigation, tacit-knowledge elicitation interviews, shadow/reverse-shadow sign-off gates, access/ownership transfer checklists, stale-doc traps, mentor capacity caps, and verified independent execution.*

## Map
- **Scope Boundary**: Structured people-to-people transfer of role capability and operational ownership—distinct from ongoing mentoring relationships (`mentorship-and-coaching-plans.md`), wiki lifecycle governance (`knowledge-base-and-wiki-governance.md`), and routine shift handovers (`shift-handovers-and-operational-logs.md`).
- **Time-Boxed Milestones**: Explicit Day 1 / Week 1 / 30-60-90 outcomes tied to observable artifacts (first safe PR, first solo runbook drill, first stakeholder update)—never vague "get up to speed."
- **Bus-Factor & Asset Inventory**: Complete list of systems, vendor portals, rotating aliases, recurring calendar jobs, unpublished scripts, and stakeholder relationships owned by the departing or ramping role.
- **Shadow → Reverse-Shadow Gate**: Proof-based transition where the incoming owner watches once, runs once while coached, and executes once completely unaided before sign-off.
- **Mentor Bandwidth & Exit Hygiene**: Protected focus hours for the onboarding buddy/mentor, explicit access revocation date for exiting staff, and updated owner tags on every referenced doc and alert rule.

## Simulate
1. **Unverified Transition Doc at Exit**:
   - A departing engineer writes a 12-link handover doc and leaves Friday. On Monday a cron job fails, the incoming owner lacks vendor console permissions, and one undocumented manual step lives only in the former owner's memory.
2. **Passive Onboarding Without Reverse-Shadow**:
   - A new hire spends 6 weeks reading docs and attending meetings with zero hands-on ownership milestones. On week 7 they face a live escalation alone and discover half the docs were stale.
3. **Hidden Personal Dependencies**:
   - Automated alerts, billing receipts, and SSL renewal notices go to the departing individual's personal email rather than a team alias. Services expire silently months after exit.
4. **Overloaded Single Mentor**:
   - Three new hires share one senior engineer with no reduction in delivery commitments. Reviews stall, burnout spikes, and new hires form inconsistent mental models via ad-hoc DMs.

## Line-Level & Implementation Checks
- **Concrete Artifact Milestones**: Verify every 30/60/90 or offboarding phase names verifiable deliverables (completed task, dry-run drill, updated runbook)—not passive verbs like "review," "read," or "shadow generally."
- **Role-Based Ownership Transfer Table**: Confirm every system, alert route, repo, vendor portal, and scheduled task lists old owner, new owner/team alias, access verified date, and old-access revocation date.
- **Tacit-Knowledge Interview Prompts**: Check offboarding plans capture edge cases, unwritten stakeholder quirks, recurring seasonal tasks, and "what broke last time" stories—not just happy-path URLs.
- **Stale-Doc Remediation Loop**: Verify new hires have a built-in duty to fix or flag every outdated setup step they hit during Week 1 so onboarding friction shrinks with each cohort.

## Verification Commands
```bash
# Scan onboarding/handoff docs for vague milestones, TBD owners, or missing access verification
rg -ni "(TBD|TODO|get up to speed|as needed|same as before|personal email|ask [a-z]+ later)" *onboarding* *offboarding* *handover* *handoff* *kt* 2>/dev/null || true
```

## Typical Failures
| Failure Mode | Symptom / Trigger | Impact |
| :--- | :--- | :--- |
| **Passive reading-list onboarding** | Weeks of doc reading with no hands-on milestone | False confidence until first real task stalls |
| **Link-dump offboarding doc** | List of URLs without reverse-shadow verification | Incoming owner hits missing permissions and undocumented steps |
| **Individual email/account binding** | Alerts, billing, or approvals tied to personal inbox | Silent expirations and lockouts weeks after departure |
| **Missing tacit-knowledge capture** | Only happy-path procedures written down | Edge cases and recurring quirks re-learned via production outages |
| **Unprotected mentor load** | Buddy keeps 100% project quota while ramping peers | Shallow feedback, delayed PRs, and slow ramp curves |
| **Skipped offboarding revocation** | Ownership updated without closing old permissions | Security exposure and accidental notifications after exit |

## Edge Cases
- **Seasonal / Annual Task Blind Spot**: Offboarding during a quiet month misses tasks that fire only once a year (tax filings, compliance audits, annual renewals); walk through the past 12 months of calendar invites and invoices during handover.
- **Remote / Cross-Timezone Shadowing Gap**: Handovers across 8+ hour timezone gaps collapse into async video recordings with zero interactive Q&A; pair short recorded walkthroughs with at least two live reverse-shadow sessions and written async decision checks.
- **Surprise Departure (Zero Notice)**: Sudden illness or immediate exit leaves no time for interviews; maintain rolling primary/backup ownership pairs and quarterly bus-factor drills for every critical workflow.
- **Day-One Environment Drift**: New hires burn their first three days fighting broken setup scripts and missing VPN/license approvals; pre-provision accounts prior to start date and test setup docs on a clean machine quarterly.

## Personas
- **Incoming Owner / New Hire**: Needs clear 30-60-90 success criteria, pre-provisioned access, a safe sandbox task, and a named buddy to unblock questions quickly.
- **Departing Owner / Subject-Matter Expert**: Needs a structured checklist covering tacit edge cases, 12-month recurring duties, and reverse-shadow sign-off rather than blank-page writing.
- **Hiring / Team Manager**: Needs explicit sign-off evidence, protected mentor bandwidth, and team-alias ownership migration before approving the transition complete.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- When offboarding plans accept a link-dump document without requiring a reverse-shadow execution drill, missing permissions and undocumented manual steps surface only after the owner leaves; require the incoming owner to complete one routine task and one recovery drill unaided before exit sign-off.
- When recurring alerts, vendor logins, or renewal reminders point to an individual's email instead of a team alias, departures silently orphan critical expirations; migrate every external binding to a role alias and verify delivery during handover.
- When an offboarding handover covers only the departing week's active tasks, annual or quarterly duties (audits, cert renewals, fiscal closeouts) go unowned until they fail; review the past 12 months of calendar events and invoices to capture seasonal obligations.
- When onboarding assigns a buddy without reducing their delivery commitments, reviews stall and new hires rely on ad-hoc DMs that perpetuate tribal knowledge; reserve protected mentoring hours and task new hires with fixing every stale setup step they encounter.
