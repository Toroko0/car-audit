---
id: operations-and-logistics/supply-and-delivery/project-launches-and-milestones
pillar: operations-and-logistics
subdomain: supply-and-delivery
tags: [launches, milestones, critical-path, capacity, scheduling]
file_types: ["*.xlsx", "*milestone*", "*launch*", "*raid*", "*schedule*"]
---
# Domain Playbook: Project Launches and Milestones

*Covers: Cross-functional project launches, critical-path scheduling, capacity auditing, dependency tracking, and slip recovery.*

## Map
- **Critical Path & Hard Constraints:** Trace the longest dependency chain from kickoff to launch date, distinguishing fixed external dates (trade show, compliance cutoff) from arbitrary internal targets.
- **Real Capacity vs. Calendar Hours:** Audit actual available focus hours after subtracting PTO, on-call rotations, recurring meetings, and support load (typically `55–65%` of gross headcount hours).
- **Milestone N -> N+1 Input Contract:** Verify every milestone's exit artifact exactly matches the required input format of the downstream milestone owner.
- **External & Cross-Team Lead Times:** Flag hidden gates (App Store review, legal redlines, ad-account approval, print shipping, security sign-off) with explicit submission buffers.
- **Scope-Cut & Launch-Tier Lever:** Confirm pre-agreed Must-Have (P0) vs. Deferrable (P1/P2) scope so slips trigger clean scope shedding instead of midnight crunch.

## Simulate
- **Capacity Reconciliation Math:** Compute `Required Effort_hrs` across all tasks vs. `Net Available Hours = Sum(FTE * Weeks * 24h_net_maker_time)`. Flag any milestone over `85%` net capacity (zero room for unknowns or bug fixes).
- **30% Critical-Path Slip Test:** Slip the highest-risk dependency (e.g., vendor API, hardware sample, or legal sign-off) by `+30%` of its duration: trace which downstream teams go idle, which launch-day assets break, and what the earliest trigger date to activate Plan B is.
- **Milestone N -> N+1 Interface Trace:** Check Milestone 2's output ("design specs locked") against Milestone 3's input ("copy finalized + legal disclaimers + localized strings"): catch missing fields *before* engineering starts building.
- **Mid-Flight Lead Replacement Drill:** Assume the project manager takes unexpected 10-day medical leave at 60% completion: verify the RAID log (Risks, Assumptions, Issues, Dependencies) and status board tell a replacement exactly what is blocked today.
- **Launch-Week Freeze & De-Confliction:** Overlay launch week against holiday calendars, billing cycles, and other org releases to catch competing support/marketing load.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| 100%-utilization scheduling | Gantt chart assumes 40 hrs/wk net coding per person | First sick day or production bug pushes the entire critical path late |
| Backward date wishcasting | Target ship date chosen first; task durations squeezed to fit | QA, documentation, and buffer weeks quietly vanish from the schedule |
| Unverified external gate | Assumes App Store / Legal / Vendor approves in 24h | Launch stalls at gate for 10 days while marketing spend burns idle |
| Milestone output mismatch | Design signs off visuals without final copy or error states | Engineering stalls mid-sprint waiting on copywriters and edge-case specs |
| Invisible cross-project conflict | Same 2 senior staff are critical-path owners on 3 launches | Silent resource contention causes simultaneous slips across all projects |
| Late-discovery integration | Parallel workstreams never connect until `T-5 days` | Incompatible assumptions force emergency rewrites right before launch |
| No pre-agreed cut list | Every stakeholder insists every feature is P0 | Team cuts testing instead of P2 scope, shipping an unstable launch |

## Edge Cases
- **Holiday / timezone blackouts:** Key approval team sits in a region with a 1-week national holiday overlapping UAT sign-off.
- **Silent dependency on shared infra:** Launch assumes a data pipeline or design-system upgrade owned by another team that just slipped 3 weeks.
- **Soft-launch vs. press embargo mismatch:** Public press release goes out on Tuesday while billing or onboarding only handles invite-only beta accounts.
- **Late compliance / accessibility rejection:** Launch fails WCAG or privacy-banner audit 48 hours before public announcement.
- **Post-launch hypercare void:** Launch team disbands on Day 1 with no named owner for Days 2–14 defect triage and customer feedback.

## Personas
- **Overcommitted Shared Specialist:** Appears on 3 teams' critical paths simultaneously; tests real net availability and contention flags.
- **External Gatekeeper (Legal / App Review):** Operates on 5–10 business-day SLAs with strict rejection criteria; tests submission lead-time buffers.
- **Mid-Flight Replacement PM:** Steps in at Week 5 of 8; tests clarity of dependency owners, cut lists, and active blocker tracking.
- **Support / Ops Receiver:** Inherits the launched product on Day 1; tests runbooks, FAQ readiness, and hypercare staffing.
- **Skeptical Executive Sponsor:** Demands scope/date/resource trade-offs early; tests whether P0 vs. P1 cut lines and kill/delay triggers are explicit.

## Line-Level & Implementation Checks
- **<= 75% Net Maker Utilization:** Verify planned FTE hours per milestone `<= 0.75 * Net_Available_Hours` (`~24–28h/week` after PTO, on-call, and recurring meetings).
- **Milestone N -> N+1 Contract Match:** Confirm every milestone's `exit_artifact` explicitly satisfies the downstream milestone's required `input_artifact` (copy, legal, localized strings).
- **External Gate SLA + Resubmit Buffer:** Check App Store, Legal, Security, and print/shipping gates include worst-case review SLA plus `1` rejection-and-resubmit cycle.
- **Explicit P1 Cut Trigger Date:** Verify launch plan defines a `P1 Cut Trigger Date` (`T-14d` or `T-21d`) and separates `P0` must-haves from `P1/P2` cuttable scope.
- **Shared Specialist Contention:** Audit critical-path owners across concurrent launches to ensure no single specialist is critical-path on `> 1` simultaneous milestone.
- **Launch Freeze & Hypercare Owner:** Confirm launch week is de-conflicted against regional holidays/billing freezes and Days 2–14 hypercare has a named triage owner.

## Verification Commands
```bash
# Flag TBD dates, missing owners, or unbuffered external gates in launch/RAID docs
rg -n "TBD|TODO" *milestone* *launch* *raid* *schedule* *.md *.csv 2>/dev/null || true

# Check milestone CSV for over-allocated weeks (> 75% net capacity) or missing exit_artifact
python3 -c 'import csv,sys; r=list(csv.DictReader(open(sys.argv[1]))); bad=[x["milestone"] for x in r if float(x.get("utilization_pct",0))>75 or not x.get("exit_artifact") or not x.get("owner")]; print("At-risk milestones:", bad)' <target_file>
```

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- Cap planned utilization at `<= 75%` of realistic net maker hours (`~24–28 hrs/week` per FTE) and assign every external approval gate its worst-case SLA plus one rejection-and-resubmit cycle.
- Require an explicit `P1 Cut Trigger Date` (`T-14d` or `T-21d`) in the launch plan so scope sheds cleanly before testing time gets compressed.
- **Launch Milestone Lacking Code-Freeze and Go/No-Go Gate**: When a cross-functional launch allows non-critical changes right up to launch morning without a formal go/no-go checkpoint, late regressions invalidate QA sign-offs; freeze non-blocker changes 48 hours before launch with explicit go/no-go criteria.
- **Public Launch Dates Ignoring External Sign-Off Lead Times**: Committing to a public launch date without placing external legal, security, or app-store reviews on the critical path causes last-minute delays. Map every external gate with conservative review buffers before announcing dates.
- Synchronize exact UTC embargo lift timestamps across internal docs, blog schedules, and external partner press kits before launch week. Mismatched regional publishing clocks leak announcements hours early.
- Gate major project launches on explicit operational readiness checks covering support training, rollback drills, monitoring alerts, and docs rather than engineering code-freeze alone. Shipping code without operational readiness turns minor bugs into prolonged outages.
- Treating a calendar launch date as immovable without written go-no-go quality gates forces teams to push unfinished features straight to customers to avoid slipping announcements. Define objective launch blockers and hold a scheduled go-no-go review before external comms fire.
- Announcing new pricing or product tiers before purging edge CDN caches serves mismatched legacy pages to early visitors clicking launch links. Include explicit cache-invalidation checks on every go-live runbook.
- Assign a dedicated on-call hypercare owner for the first seven days after major launches with pre-agreed escalation channels and bug-fix capacity. Disbanding project teams on launch day leaves early regressions unowned.
- Working quietly in isolation until the final launch review allows stakeholder preference mismatches to compound into expensive end-stage rework right before release day. Schedule brief mid-milestone demo checkpoints with explicit acceptance signoff while changes remain cheap.
- Launching high-visibility releases without designating one accountable lead authorized to pause or revert causes hesitant committee debates during active failures. Assign explicit go-no-go authority before launch day.
- Stacking sequential cross-team launch dependencies end-to-end without a slack buffer turns any minor delay into a slipped public announcement; add explicit buffer days before external dates and track the critical path weekly.
- Dispersing project engineers onto brand-new initiatives immediately on launch day leaves early adopters facing slow bug fixes when first-week defects surface; hold a one-week hypercare rotation before releasing team members.
- Publishing a feature launch announcement before handing FAQs and known-issue macros to customer support spikes first-day response times. Gate go-live on signed-off support readiness.
- Scheduling high-risk launches right before holidays or peak sales weekends lowers available on-call responders and magnifies customer impact. Maintain launch blackout calendars aligned with business peaks.
- Closing launch checklists immediately on go-live day misses slow-burn regressions, rising tickets, and activation drop-offs appearing over the first week. Schedule a mandatory day-three post-launch metric review.
- Setting a global launch date strictly against headquarters calendars drops go-live onto regional public holidays where local support, payment clearing, and legal responders are offline. Cross-check every target region holiday calendar during milestone planning and require active regional staffing sign-off before locking launch dates.
- Rewarding launch leads for keeping weekly dashboards green pressures teams to conceal schedule slips and unresolved blockers until final integration. Replace subjective status colors with artifact-based readiness checks and reward early escalation of risks.
- Scheduling release milestones by adding calendar months from January 31 causes automated date tools to clamp to February 28 and silently shift downstream gates. Express milestone buffers in explicit elapsed business or calendar days anchored to the target launch date.
- Shipping a major milestone with a feature flag defaulted to enabled and no tested kill-switch path forces a full deployment revert when a launch regression appears. Default high-risk flags off in production until explicit canary approval and rehearse disabling the flag before go-live.
- When coordinated launch schedules list local wall-clock times across regions during daylight-saving transition weeks, automated posts and partner announcements fire an hour early or late. Pin every external milestone and embargo lift strictly to UTC timestamps with regional conversions generated automatically.
- Running a gradual feature flag rollout alongside an irreversible pricing or billing schema migration causes flagged-off users to be billed for unavailable features during rollback. Sequence billing changes behind a separate reversible gate after feature adoption stabilizes.
- Reverting a failed launch by disabling only the frontend flag leaves background schema migrations and webhooks mutating data in the new format. Pair every launch flag with an idempotent rollback plan that safely drains or pauses downstream writers first.
- Launch-day signup bursts immediately exhaust default email, messaging, or upstream API quotas sized for steady-state baseline volume, silently dropping confirmations. Request written burst quota increases two weeks prior to launch and validate peak minute-level throughput in staging.
- When a launch plan omits numeric rollback criteria, teams default to debating fixes under pressure while customer errors accumulate. Document explicit error-rate, latency, or order-failure thresholds that authorize immediate reversion without waiting for executive sign-off before go-live.
- Approving a small late tweak after code freeze without reopening validation invalidates prior sign-offs. Require any post-freeze change to reset dependent milestone checks and record explicit schedule impact.
- Treating rollback criteria as an informal footnote leaves launch teams improvising under pressure when early metrics degrade post-cutover. Define quantitative abort thresholds, a named go-no-go owner, and a rehearsed reversal procedure before launch day.
- Driving announcement-day traffic spikes against default vendor rate limits or daily email quotas triggers silent throttling and dropped onboarding flows right at peak demand. Audit every downstream quota ceiling and request temporary burst increases at least 10 days before launch.
