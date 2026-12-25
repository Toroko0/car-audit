---
id: business-and-finance/org-and-governance/employee-onboarding-and-ramps
pillar: business-and-finance
subdomain: org-and-governance
tags: [employee-onboarding, ramp-plan, enablement, provisioning, retention]
file_types: ["*.xlsx", "*onboarding*", "*ramp*", "*checklist*"]
---
# Domain Playbook: Employee Onboarding & Ramps

*Covers: New-hire 30-60-90 day plans, IT/access checklists, sales/engineering ramp models, and buddy systems.*

## Map
1. **Day-0 Provisioning Gate**: Verify laptop shipment, IdP/SSO, email, repo/CRM access, payroll/tax forms, and security training are queued *before* start date (`T-5` business days).
2. **30-60-90 Milestones**: Define observable ramp outputs per phase (Day 7: first PR/mock call; Day 30: owned scoped task; Day 60: solo execution; Day 90: full quota/on-call).
3. **Context & Documentation Pack**: List architecture maps, glossary of internal acronyms, customer personas, and "how decisions get made" guides.
4. **Feedback & Early-Warning Checkpoints**: Schedule formal manager + buddy syncs at Day `14, 30, 60, 90` to catch expectation drift early.

## Simulate
1. **Day-1 Cold-Start Walkthrough**: Trace Monday 09:00 AM for a new remote engineer or AE:
   - Flag if laptop arrives Wednesday, IT ticket for GitHub/CRM takes `4` days, and local dev setup readme is 9 months stale (`6` broken env vars) — burns the entire first week!
2. **Ramp-to-Quota / Productivity Reality Check**: Verify financial plan and manager expectations match real ramp curves (e.g., an enterprise AE with a 90-day sales cycle cannot hit 100% closed-won quota in Month 2 unless handed warm Stage-3 pipeline).
3. **Mid-Flight Buddy Absence Check**: Simulate the assigned onboarding buddy going on unplanned 2-week PTO during Week 1; verify documentation and backup peer support prevent stranding the hire.
4. **90-Day Pass/Fail Signal Clarity**: Check whether a manager can tell by Day 45 if the hire is thriving vs. struggling, or if vague "still ramping" excuses delay action until Month 7.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| "Sink or Swim" Zero Plan | New hire told "read Confluence and shadow calls" | Takes 2x longer to contribute; top talent quits in 6 months |
| Broken Day-1 Access Chain | Waiting 5-10 days for GitHub, AWS, or Salesforce | Kills Day-1 excitement; forces idle shadowing for 2 weeks |
| Unrealistic Quota Ramp Math | Full quota charged in Month 1 on 90-day cycle | New AEs miss early targets, lose morale, churn at Month 6 |
| Tribal-Knowledge Overload | Docs full of undefined internal codenames/acronyms | Hire afraid to ask "obvious" questions; silent mistakes |
| No Early Calibration Sync | First real feedback arrives at 6-month review | Fixable communication/skill gaps harden into terminal PIPs |
| Concurrent Cohort Overload | 10 hires start same Monday with 1 manager | Manager calendar explodes; nobody gets meaningful coaching |

## Edge Cases
- **Remote / Async Timezone Isolation**: Hiring one remote employee in a `9`-hour offset timezone without async recorded walkthroughs or overlapping sync hours isolates them from critical tribal context.
- **Executive Onboarding Blindness**: Senior leaders (VPs/Directors) often skip structured onboarding ("they know what to do"), leading to costly cultural/political misfires in first 60 days.
- **Security Access Least-Privilege Lag**: Granting blanket `Admin` on Day 1 because scoped role permissions are broken creates permanent compliance debt.
- **Acquired / Contractor-to-FTE Transition**: Assuming a converted contractor "already knows everything" skips company strategy, benefits, and career-ladder alignment.

## Personas
- **Remote Day-1 New Hire**: Sits staring at a 404 repo permissions error and 40 undefined Slack acronyms on Monday morning.
- **Overloaded Hiring Manager**: Books zero 1-on-1 prep and assumes osmotic learning will ramp the hire.
- **Ramping Account Executive**: Needs call recordings, battlecards, and warm territory handoffs before quota clock starts.
- **IT & Security Ops Lead**: Needs `T-5` day lead time and role-based access templates instead of Friday afternoon urgent pings.

## Line-Level & Implementation Checks
- **T-5 Provisioning Gate & Role-Scoped Access**: Verify every IT/access checklist line item (hardware, IdP/SSO, repo, CRM) has a `T-5` business-day lead time, a named Role owner, and least-privilege role groups (no blanket `Admin` defaults).
- **30-60-90 Observable Output Criteria**: Check each milestone row (`Day 7, 30, 60, 90`) specifies a verifiable output artifact (e.g., merged PR, shadowed call scorecard, solo close) rather than vague verbs ("understand", "familiarize").
- **Ramp-Curve vs. Financial Plan Parity**: Verify sales quota or engineering velocity ramp percentages in the onboarding sheet match the headcount financial model and realistic sales-cycle / codebase complexity.
- **Buddy Backup & Manager Sync Cadence**: Confirm Day `14, 30, 60, 90` calibration syncs are pre-scheduled and every buddy assignment lists a backup peer role for PTO coverage.
- **Setup Runbook & Acronym Hygiene**: Audit linked dev-setup or tool guides for broken env vars, stale URLs, and undefined internal acronyms without a linked glossary.
- **Timezone Async Parity**: For remote hires with `>= 4h` timezone offset, verify recorded walkthroughs and async Q&A channels are explicitly listed alongside live sessions.

## Verification Commands
```bash
# Flag TBD owners, stale placeholders, or blanket Admin grants in onboarding checklists
rg -n "TODO|TBD|FIXME|Admin|placeholder" *onboarding* *ramp* *checklist* *.md *.csv 2>/dev/null || true

# Validate onboarding CSV checklists for missing owner_role or due_day columns
python3 -c "import glob, csv; [print(f, i, r) for f in glob.glob('*onboarding*.csv') + glob.glob('*checklist*.csv') for i, r in enumerate(csv.DictReader(open(f)), 2) if not r.get('owner_role') or not r.get('due_day')]"
```

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Employee Onboarding Lacking 30-60-90 Day Checkpoints**: When new hires receive laptop setup without written 30-60-90 day expectations and an assigned onboarding buddy, ramp time doubles and early misalignment goes undetected; ship a role-specific 30-60-90 plan before day one.
- **Employee Onboarding Lacking Thirty-Sixty-Ninety Milestones**: Assigning new hires ad-hoc starter tickets without defined thirty-sixty-ninety-day expectations leaves roles ambiguous and delays independent productivity. Pair every new hire with an assigned peer buddy, a documented starter project, and written milestone check-ins across the first ninety days.
- **Employee Onboarding SSO Group Deprovisioning Access Orphan**: When automating employee access provisioning through SSO group assignments, failing to map nested group memberships during role changes leaves orphaned permissions active; audit nested directory group assignments during role transitions.
- **New Hire Onboarding Without 30-60-90 Day Milestones**: Onboarding new hires without written 30-60-90 day expectations leaves them uncertain of success criteria and extends ramp time. Publish concrete 30-60-90 day deliverables and pair each hire with a peer onboarding buddy.
- Waiting until a new hire's start date to request SSO groups, developer licenses, and repository permissions leaves engineers idle for their entire first week. Trigger role-based IT provisioning tickets one week before start date and verify core logins during day-one orientation.
- Requesting hardware, SSO groups, and repository permissions on a new hire's start date leaves engineers idle during their highest-motivation opening week. Trigger automated provisioning checklists at least one week prior to start date with owner confirmation.
- Delaying access permissions and scoped starter tasks past week one stalls new-hire momentum and raises early uncertainty; pre-provision repository, tool, and documentation access before day one and assign a small shippable starter ticket.
- Greeting new hires with vague encouragement rather than written 30-60-90 expectations causes uneven ramp speed and surprise feedback later. Define concrete early deliverables and check-in dates during week one.
- Canceling early onboarding 1-on-1s during busy sprints delays crucial feedback and lets minor misunderstandings harden into slow ramps. Protect recurring first-quarter check-ins on manager calendars.
- Assigning an overloaded senior engineer as an onboarding mentor while leaving their sprint ticket load untouched causes check-ins to cancel repeatedly during busy weeks. Dedicate protected capacity inside sprint planning for buddies mentoring new hires through the first thirty days.
- Assigning onboarding buddies without reducing their sprint load leaves new hires hesitant to interrupt busy mentors; explicitly allocate buddy mentoring hours inside sprint planning for the first four weeks.
- When IT provisioning starts only after a new hire arrives, waiting for email and tool approvals stalls momentum during week one; trigger an automated pre-boarding access checklist five business days prior to start.
- Gate privileged production console, database, and repository admin access behind completed security awareness, MFA enrollment, and least-privilege role approval. Granting broad day-one access expands blast radius before new hires understand internal safeguards.
- Telling new hires to shadow teammates casually with no concrete starter deliverables stretches ramp time and hides misalignment until probation review. Pair each hire with an onboarding buddy and explicit 30-60-90 day learning and shipping milestones reviewed weekly.
- When new hires receive only self-serve docs and no assigned peer buddy, small setup questions sit unasked for days; pair every joiner with a dedicated buddy for daily 15-minute check-ins during week one.
- Leaving new remote hires with no dedicated peer buddy forces them to hesitate over basic unwritten norms and delays first contributions. Pair every newcomer with a peer buddy for the first thirty days.
- Evaluating thirty-day onboarding solely on completed reading videos and attended meetings delays hands-on learning and masks environment friction. Define concrete starter shipping milestones scaled progressively across weeks one through four.
- Hold a structured 30-day two-way check-in asking new hires what felt confusing, missing, or broken in docs while memories remain fresh. Fresh eyes spot onboarding gaps invisible to tenured teammates.
- Define progressive 30-60-90-day ramp milestones pairing learning goals with realistic rising output expectations for new hires. Holding month-one starters to veteran throughput discourages thorough system understanding and spikes early attrition.
- Onboarding large hiring cohorts in the same week without capping mentee-to-reviewer ratios creates review queues and stalls early deliverable feedback past day thirty. Cap concurrent new hires per senior mentor and stagger start dates or rotate code-review capacity explicitly.
- Provisioning new hires by copying an existing teammate's account silently inherits accumulated legacy roles, admin rights, and sensitive group memberships. Assign access strictly from least-privilege role templates reviewed before start date and require explicit approval for elevated permissions.
- Assigning full-period quotas to hires starting late in a month creates mathematically unreachable attainment targets and distorts rolling capacity forecasts. Prorate first-period targets strictly by active working days remaining after baseline training completion.
- Provisioning new hires by cloning a senior teammate's permissions defaults the account to years of accumulated admin access, bypassing least-privilege reviews from day one. Assign role-based starter permission templates instead and require separate timed approvals for elevated production privileges.
- Adding new hires automatically to dozens of noisy chat channels buries critical onboarding checklists and team norms. Start new joiners with a minimal role-specific channel set and expand gradually after week two.
- Pairing more than two simultaneous new hires with one peer buddy saturates their daily review window and leaves newcomers stalled on basic access blockers. Rotate buddy assignments across tenured staff and cap active mentees per cycle at two.
