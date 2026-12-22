---
id: operations-and-logistics/supply-and-delivery/change-management-and-rollouts
pillar: operations-and-logistics
subdomain: supply-and-delivery
tags: [change-management, rollouts, adoption, training, governance]
file_types: ["*.xlsx", "*rollout*", "*enablement*", "*comms*"]
---
# Domain Playbook: Change Management and Rollouts

*Covers: New tool rollouts, policy/process changes, phased pilot waves, enablement training, resistance handling, and adoption tracking.*

## Map
- **Change Impact & Stakeholder Map:** Identify every affected group, what specifically stops/starts/changes in their daily routine, and what incentive friction they face.
- **Phased Wave & Pilot Gate:** Verify a small representative pilot (`5–15%`, including skeptical power users—not just enthusiastic volunteers!) validates real workflows before org-wide rollout.
- **Enablement & Job-Aid Readiness:** Confirm 2-minute task-based cheat sheets, office hours, and "how do I do X now?" lookup tables exist *before* announcement day.
- **Dual-System Sunset & Shadow Prevention:** Map exact cutoff dates when old tools/spreadsheets go read-only so teams don't keep running parallel shadow workflows.
- **Adoption Telemetry & Feedback Loop:** Track real behavioral completion metrics (active workflow runs, error rates, support tickets) rather than email open rates or training attendance.

## Simulate
- **Adoption Curve & Support-Surge Math:** Estimate `Week-1 Help Tickets = Affected_Users * 0.25–0.40`. Verify dedicated floor-walkers / Slack triage office hours can absorb that spike without blocking BAU support.
- **Incentive & Friction Walkthrough:** Trace a busy frontline rep who used to finish a task in 45 seconds using the old spreadsheet: if the new compliant workflow takes 4 minutes with 9 required fields, predict where shadow spreadsheets or garbage placeholder entries (`"N/A"`, `"test"`) will appear.
- **Skeptical Pilot Stress Test:** Run the pilot with at least 2 high-volume skeptics and 1 regional edge team; require `< 5%` blocker defects and `>= 80%` unassisted task completion before advancing to Wave 2.
- **Training Decay Simulation:** Check what happens to employees hired 3 weeks *after* launch or returning from 2-week parental/medical leave: verify self-serve onboarding paths exist once launch hype ends.
- **Executive & Middle-Manager Alignment Check:** Test if middle managers are still evaluated on legacy KPIs that conflict with the new workflow; if so, expect passive resistance until KPIs update.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Email-blast "launch and pray" | Friday 17:00 memo announces mandatory new tool on Monday | Confusion, 300 urgent tickets Monday morning, widespread non-compliance |
| Echo-chamber pilot group | Only enthusiastic HQ early-adopters test the rollout | Real-world edge cases and frontline friction explode during company-wide wave |
| Voluntary sunset of old tool | Old spreadsheet/form stays editable indefinitely | Half the org uses old process, half uses new; data splits across two systems |
| Feature-tour training | 60-minute demo explains every menu button instead of daily tasks | Users forget 80% within 48 hours and still don't know how to handle exceptions |
| Compliance without workflow speed | New process triples clicks for frontline workers | Staff invent shadow tools or enter dummy values to hit daily quotas |
| Middle-manager KPI mismatch | Leadership pushes new quality check while managers reward speed only | Managers quietly tell teams to bypass the new step to hit weekly targets |
| Day-2 abandonment | Launch team celebrates Go-Live and closes support channel | Friction compounds in Weeks 2–4; adoption stalls at 35% |

## Edge Cases
- **Shift-worker / non-desk reach gap:** Warehouse, retail, or field staff lack company email or time to watch 20-minute training videos during paid shifts.
- **Accessibility & language mismatch:** Rollout materials published in English-only dense PDFs for multilingual regional teams or screen-reader users.
- **Concurrent change fatigue:** Same department absorbs 3 tool/policy changes in one month, causing cognitive overload and errors across all three.
- **Union / works-council consultation miss:** Process or monitoring change deployed in EU/regulated region without required prior worker-council notice.
- **Champion burnout:** Local team "super-users" get flooded with peer troubleshooting on top of full quotas with zero workload relief.

## Personas
- **Skeptical Power User:** Knows every shortcut in the legacy tool; exposes unnecessary clicks, missing bulk actions, and slow UI workflows.
- **Busy Middle Manager:** Pressured to hit weekly team numbers; reveals conflicting incentives and workload gaps during the transition dip.
- **Shift / Field Worker:** Has 5 minutes between dispatches on a phone; tests mobile job aids, concise visual guides, and paid training time.
- **Post-Launch New Hire (Week 6):** Missed all live townhalls and launch Slack threads; tests self-serve documentation and default onboarding templates.
- **Rollout Champion / Floor-Walker:** Answers real-time questions in Week 1; tests escalation paths for unexpected workflow bugs.

## Line-Level & Implementation Checks
- **Representative Wave-1 Pilot:** Verify Wave-1 pilot roster (`5–15%`) explicitly includes skeptical high-volume frontline users and regional edge teams—not just HQ volunteers.
- **Hard Legacy Sunset Date:** Confirm rollout plan specifies an exact `read_only_sunset_date` for old spreadsheets/tools before Wave 2 begins.
- **Week-1 Support Surge Staffing:** Verify `Allocated_Floor_Walker_Hours >= Affected_Users * 0.30 * Avg_Ticket_Min / 60` for launch week.
- **Task-Completion & Dummy-Input Telemetry:** Confirm success metrics track end-to-end task time and garbage-input rate (`"N/A"`, `"test"`) rather than email opens or webinar attendance.
- **Middle-Manager KPI Alignment:** Check manager scorecards for legacy speed/volume KPIs that directly conflict with the new compliant workflow.
- **Post-Launch & Shift-Worker Access:** Verify 2-minute visual/mobile job aids, multilingual translations where needed, and self-serve onboarding for Week-6+ new hires.

## Verification Commands
```bash
# Flag missing sunset dates, TBD milestones, or unowned rollout waves
rg -n "TBD|TODO|voluntary sunset" *rollout* *enablement* *comms* *.md 2>/dev/null || true

# Verify pilot roster CSV includes skeptic/frontline segments and rollout plan has sunset dates
python3 -c 'import csv,sys; r=list(csv.DictReader(open(sys.argv[1]))); segs={x.get("segment") for x in r}; assert "skeptic" in segs or "frontline" in segs, f"Pilot missing skeptics: {segs}"' <target_file>
```

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Always include skeptical high-volume frontline users in the Wave-1 pilot and lock a hard read-only sunset date for the legacy tool before launching Wave 2.
- Measure rollout success by *end-to-end task completion time and garbage-input rate* during Weeks 1–4, not webinar attendance or login counts.
- **Phased Rollout Skipping Canary Bake Window**: When a rollout promotes from 5 percent canary to 100 percent within minutes without a minimum bake window, slow memory leaks or delayed cron failures hit all customers; enforce an explicit soak timer and error-budget gate between stages.
- **Tool Rollout Without Departmental Champions**: Launching a new company-wide workflow via a single announcement email without departmental champions leads to shadow spreadsheets and silent reversion. Appoint peer champions in each team and host live office hours for the first 30 days.
- **Rollout Change Freeze Omitted Around Peak Traffic Windows**: Scheduling non-critical infrastructure or fulfillment changes during peak seasonal demand multiplies incident blast radius and eliminates slack for rollback. Enforce a pre-announced change freeze window covering peak events and require executive sign-off for emergency patches only.
- **Rollout Plans Missing Stakeholder Communication Cadence**: Deploying workflow or policy changes quietly without advance notice, role-specific training summaries, and a feedback channel leaves frontline teams improvising workarounds on day one. Publish a phased communication schedule covering why the change matters, exact cutover times, and who to contact for blockers.
- Deploying staged operational rollouts behind configuration flags without naming who can flip the kill switch and what error threshold triggers rollback leaves responders hesitating during incidents. Assign one release commander, document the rollback threshold upfront, and test flag reversal before ramping traffic.
- Transferring refrigerated goods between logistics providers without enforcing a strict, sub-15-minute handoff SLA leads to temperature excursions and spoilage. Fix: Require continuous digital temperature loggers inside the cargo and enforce active dock-to-dock handoff SLAs.
- Mixing different expiry batches of perishable goods in the same pick-bin breaks FIFO (First-In, First-Out) rotation logic. Fix: Enforce strict single-batch binning or use gravity-fed flow racks loaded from the rear.
- Charging lead-acid forklift batteries in unventilated areas causes explosive hydrogen gas accumulation. Fix: Install active ventilation fans interlocked with the charging station circuit to ensure safe air exchanges.
- Automatically routing delivery drivers to the geographic center of a zip code when a specific street address fails to parse results in abandoned deliveries. Fix: Implement a strict fallback mechanism that either requests a manual drop-pin from the customer or flags the package for human dispatch review.
- Relying strictly on sequential node-by-node order signaling causes massive over-ordering (the Bullwhip Effect) in response to minor downstream demand spikes. Fix: Share real-time Point of Sale (POS) data and demand forecasts simultaneously across all tiers of the supply chain.
- Storing heavy point-loads directly on wire decking without underlying cross-beams causes structural failure. Fix: Distribute heavy concentrated weight on wooden pallets spanning the horizontal structural beams.
- Deploying user-visible workflow changes without informing customer support and key account owners ahead of rollout creates avoidable ticket spikes and brand friction; publish release notes internally forty-eight hours prior to launch.
- Rolling back a flawed feature silently without updating status pages or contacting impacted users leaves teams guessing whether failed actions need resubmission. Post a clear all-clear note stating recovery and retry guidance.
- Launching new internal tools without archiving or redirecting old handbook pages sends returning staff straight into outdated steps and drives repeat helpdesk tickets. Freeze and redirect deprecated guides simultaneously with production cutover.
- Deploying non-critical infrastructure changes during peak seasonal sales or right before weekends amplifies outage blast radius when on-call staffing is lean; enforce scheduled change-freeze windows with explicit VP-level override approval.
- Turning on major customer-facing changes for all users in a single switch forces emergency rollbacks under peak ticket volume. Stage rollouts through canary cohorts with clear pause metrics between rings.
- Deploying user-visible workflow changes immediately without advance notice, updated training notes, or sandbox preview floods support queues on launch day. Publish change briefs and enable opt-in previews ahead of mandatory cutover dates.
- Bumping staged rollouts rapidly across traffic percentages misses slow leaks, retry storms, and scheduled batch errors that need hours to surface. Enforce minimum soak windows per ring before expanding.
- Roll out major operational tool changes to a representative pilot cohort across one full billing or reporting cycle before company-wide cutover. Big-bang launches magnify unforeseen edge cases across every team simultaneously on peak days.
- Avoid non-emergency production or operational rollouts late Friday or right before public holidays unless full support coverage is explicitly staffed. Low-staffed windows turn small bugs into prolonged weekend incidents.
- When scheduling non-urgent process or software rollouts during peak retail or holiday periods, reduced on-call staffing amplifies minor defects; publish a shared change-freeze calendar covering all served regions.
- When staged rollouts omit explicit abort thresholds, teams debate whether anomalies are transient while customer impact expands; define objective error or delay limits that trigger immediate rollback before launch.
- Mandating a new internal workflow via a single company-wide announcement memo leaves skeptical teams clinging to legacy spreadsheets quietly. Recruit respected peer champions in each department for pilot testing before broad rollout and capture concrete time-saved examples from early adopters.
- When change tickets close immediately after deployment without running one live smoke check, silent config errors linger until users complain; require a timed post-rollout health check before marking changes complete.
- Marking a system rollout complete immediately after sending training slides overlooks quiet workarounds and shadow spreadsheets persisting weeks later. Audit actual usage telemetry and hold brief floor check-ins thirty days post-launch to remove lingering adoption friction.
- Brief frontline managers with concise FAQ scripts and expected workflow shifts at least one week before announcing major internal process changes company-wide. Unprepared managers amplify rumors and undermine adoption during team questions.
- When product or logistics teams change customer-facing rules without briefing support ahead of launch, ticket queues spike with unanswerable inquiries; share a one-page FAQ and launch timestamp 48 hours prior.
- When temporary rollout flags remain active long after reaching 100 percent, dead code branches obscure live behavior during incidents; pair every new flag with a removal ticket dated two weeks post-launch.

