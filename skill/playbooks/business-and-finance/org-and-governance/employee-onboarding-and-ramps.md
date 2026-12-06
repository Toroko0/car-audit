---
id: business-and-finance/org-and-governance/employee-onboarding-and-ramps
pillar: business-and-finance
subdomain: org-and-governance
tags: [employee-onboarding, ramp-plan, enablement, provisioning, retention]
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

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
