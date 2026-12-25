---
id: business-and-finance/org-and-governance/org-reorgs-and-team-topologies
pillar: business-and-finance
subdomain: org-and-governance
tags: [org-design, reorgs, team-topologies, ownership, communication]
file_types: ["*.yaml", "*.yml", "*org*", "*topology*", "*ownership*"]
---
# Domain Playbook: Org Reorgs & Team Topologies

*Covers: Org chart restructurings, product/platform team splits, span-of-control audits, and cross-team ownership boundaries.*

## Map
1. **Conway's Law Alignment**: Map team boundaries directly against desired software/customer value streams (`stream-aligned`, `platform`, `enabling`, `complicated-subsystem`) rather than legacy reporting accidents.
2. **Span of Control & Layers**: Count direct reports per manager (`5-9` healthy IC span; `< 3` means unnecessary middle layer; `> 12` starves coaching/1-on-1s).
3. **Single-Threaded Ownership**: Verify every critical service, customer journey, and metric has exactly ONE owning team — flagging shared "everyone owns it" gray zones.
4. **Interface & Handoff Contracts**: Define API/SLA boundaries where teams interact so reorgs reduce cross-team meetings rather than multiplying them.

## Simulate
1. **Cross-Team Dependency Hop Count**: Trace a standard customer feature change (UI + API + schema + billing); how many separate teams must approve/schedule sprints for it to ship?
   - Flag if moving from `1` full-stack team to separate Frontend, Backend, DB, and QA silos increases handoff hops from `1` to `4` (multiplies cycle time `3-4x`!).
2. **Transition Trough & Oncall Orphan Test**: Simulate Day 1 after the reorg: who holds the pager for legacy Service X, who finishes half-done Q2 commitments, and which manager owns active promo/PIP packets?
3. **Manager-Layer Overhead Check**: Count management layers from CEO to IC; if a `60`-person org has `5` management layers, information distortion and approval latency dominate real work.
4. **Matrix Ambiguity Stress**: For dotted-line matrix setups (e.g., PM reports to Product, Engineers to Eng, Designer to Design), test who resolves a deadlock when priorities clash on Tuesday afternoon.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Horizontal Component Silos | Separate UI, API, DB, QA teams for one product | Every simple feature requires 4-team sprint coordination |
| Orphaned Services Post-Reorg | Teams reshuffled without assigning legacy repos | Production alerts fire with zero on-call owners; bitrot spreads |
| Micro-Manager Layers (`Span <= 2`) | VP -> Director -> Manager -> Lead for 12 ICs | Slow telephone-game approvals; bloated overhead burn |
| Overloaded Manager (`Span >= 14`) | 1 EM manages 16 engineers across 4 projects | Zero coaching, missed burnout signals, sloppy reviews |
| Constant 6-Month Reorg Whiplash | New org chart every two quarters | Teams stop investing in long-term architecture; cynicism rises |
| Reorg as Avoidance of Firing | Shuffling an underperforming leader sideways | Spreads dysfunction to a new team instead of fixing root cause |

## Edge Cases
- **Platform Team Without Customers**: Creating an internal "Platform Team" that dictates tools top-down without treating product teams as voluntary customers creates friction and shadow workarounds.
- **Unplanned Comms Blast Radius**: Announcing a reorg Friday afternoon or leaking partial org charts before affected managers talk to direct reports triggers panic attrition.
- **Geo / Timezone Split Within Single Squad**: Splitting one 6-person pod evenly across SF and Bangalore with zero overlapping work hours creates 24-hour PR review stalls.
- **Post-Acquisition Integration**: Merging two parallel sales or engineering orgs without picking a single canonical CRM/codebase/leveling band leaves permanent dual-faction politics.

## Personas
- **Full-Stack Feature PM**: Blocked for 6 weeks waiting on separate Backend, Platform, and Design silos to align sprints.
- **Overstretched Engineering Manager**: Has 15 direct reports and spends 38 hours/week in 1-on-1s and status syncs.
- **Orphaned On-Call Engineer**: Still getting paged at 3 AM for a service transferred away on the org chart 4 months ago.
- **Skeptical Senior IC**: Watches the third reorg in 14 months without a clear problem statement or ownership map.

## Line-Level & Implementation Checks
- **Span-of-Control Bounds**: Check every manager node in the proposed org chart: flag `span < 3` (bloated middle layer) or `span > 12` (coaching starvation), targeting `5–9` for IC managers.
- **Single-Threaded Service & Metric Ownership**: Verify every production service, repo, customer journey, and on-call rotation maps to exactly ONE owning team (`0` orphans, `0` shared "everyone" owners).
- **Cross-Team Handoff Hop Count**: Trace a representative feature/incident through the proposed topology and verify handoff hops do not increase vs. current state.
- **Interface & SLA Contract Completeness**: For every `platform` or `complicated-subsystem` boundary, confirm a documented API/SLA contract and escalation path exists.
- **Day-1 Transition & Inflight Ownership**: Check the cutover plan for explicit owners of legacy services, inflight Q-commitments, active PIP/promo packets, and PagerDuty/Slack channel transfers.
- **Timezone Overlap Within Pods**: Verify members of any single stream-aligned squad share `>= 4` overlapping core work hours per day.

## Verification Commands
```bash
# Audit org-chart CSVs for manager span-of-control outliers (<3 or >12 direct reports)
python3 -c "import glob, csv, collections; [print(f, {m: c for m, c in collections.Counter(r.get('manager_id') for r in csv.DictReader(open(f)) if r.get('manager_id')).items() if c < 3 or c > 12}) for f in glob.glob('*org*.csv')]"

# Check ownership/topology files for TBD owners, orphaned services, or shared team ambiguity
rg -ni "TBD|TODO|everyone|shared|unassigned|orphan" *org* *topology* *ownership* *.md *.yaml *.yml *.csv 2>/dev/null || true
```

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Org Reorg Redrawing Reporting Lines Without Team APIs**: When a reorganization changes manager reporting lines without redefining cross-team handoff interfaces and shared service ownership, dependencies stall in ambiguity; publish explicit team interaction modes and SLAs alongside the org chart.
- **Team Reorgs Announced Before Individual Manager Briefings**: Broadcasting organizational chart changes in an all-hands meeting before briefing directly affected managers and individuals creates rumors, shock, and abrupt regrettable attrition. Hold private one-on-one transitions first, prepare written FAQs covering role scope, and publish the updated chart immediately afterward.
- **Team Reorganization Leaves Shared Services Without Clear Ownership**: Announcing new reporting lines during a reorganization without reassigning every shared service, on-call rotation, and budget code leaves critical systems orphaned in handoff gaps. Publish a complete service-to-team ownership matrix with explicit cutover dates before dissolving old teams.
- **Reorgs Announced Without Charter or Q&A Plan**: Announcing an organizational restructuring without clear team charters, reporting lines, and an immediate Q&A forum triggers uncertainty and preventable attrition. Publish a written transition FAQ alongside the reorg announcement.
- **Horizontal Layer Teams Creating Cross-Team Handoffs**: Organizing engineering teams strictly by technical layer such as frontend, backend, and database rather than business value streams creates multi-team handoff queues for every feature. Structure stream-aligned teams around end-to-end product domains.
- Separating tightly coupled frontend, backend, and product owners into distant functional silos slows feature delivery through cross-org ticket handoffs and conflicting priorities. Keep stream-aligned teams cross-functional around one clear customer outcome with shared metrics.
- Leaving initiatives co-owned jointly by product, engineering, and design leads without naming one final tie-breaking owner causes slow consensus deadlock whenever priorities conflict. Assign one directly responsible individual per milestone alongside clear consulted stakeholders.
- Delaying directory, wiki, and approval-group updates after reorganizations forces staff to chase wrong leads for sign-offs. Update source-of-truth org trees and automated routing rules on effective date.
- Modifying directory permissions or team channels prior to live manager announcements leaks restructuring news piecemeal and erodes psychological trust. Sequence communication briefings before workspace updates.
- Announcing new team boundaries and manager trees without assigning explicit owners for legacy services, on-call rotations, and recurring dashboards creates orphaned systems that degrade silently. Publish a complete service-transfer matrix before finalizing reorg effective dates.
- Splitting monolithic engineering groups into autonomous squads without defining interface ownership and change-notice rules produces duplicated tooling and integration friction; publish explicit team-interaction modes for every shared boundary.
- Announcing team reorganizations without mapping every legacy service, alert, and repo to a single receiving team creates unowned orphans during outages. Complete an ownership transfer ledger before moving squads.
- Reorganizing teams without reassigning on-call rotations, repositories, and runbooks leaves shared services unowned during incidents; require a signed service-ownership transfer checklist before deprecating legacy team structures.
- Verify every newly formed squad retains enough trained engineers—typically at least five to six—for a sustainable on-call rotation before splitting ownership. Tiny two-person rotations cause rapid sleep loss and attrition.
- When splitting teams strictly by technical layer rather than end-to-end user journey, trivial updates bounce through multiple backlogs and stall; align squads around cohesive customer flows with clear API contracts.
- Name interim decision owners and customer escalation contacts on day zero of any reorganization announcement even when permanent hiring remains open. Leadership vacuums stall cross-functional approvals and amplify employee uncertainty.
- Publishing a new org chart overnight without clarifying who owns in-flight services, on-call rotations, and open customer commitments creates weeks of ownership limbo and duplicate work. Pre-assign transition owners, RACI handoffs, and temporary dual-reporting windows before announcing structural shifts.
- Before announcing a team reorganization, map shared services, on-call rotations, and API ownership handoffs in writing between outgoing and incoming leads. Restructuring reporting lines without explicit boundary ownership creates orphaned alerts and dropped deliverables.
- When restructuring shifts reporting lines without formally handing off legacy backlogs, staff juggle competing requests from prior and current managers; publish a dated ownership cutoff and route legacy asks through the new lead.
- Dividing one tech lead formally fifty-fifty across unrelated squads guarantees delayed reviews and split accountability during deadline clashes. Assign single-threaded ownership wherever stakes are high.
- Reorganizing collaborating engineering and review teams across regions with zero shared working hours turns quick clarifications into multi-day cycle delays. Verify at least two hours of overlapping synchronous time between interdependent squads before finalizing reporting boundaries.
- Consolidating more than ten direct reports under one manager who gates routine budget or release approvals stalls team velocity behind silent review queues. Cap direct-report spans below eight or delegate explicit dollar and risk thresholds to team leads before the new chart takes effect.
- Restructuring teams without explicitly remapping default cloud and vendor cost centers silently bills new product lines to legacy departments and breaks margin reporting. Cut over billing tags, purchase-order approvers, and forecast cost centers atomically on the effective reorganization date.
- When reporting lines change in a reorganization, workflow tools that retain old team membership by default leave transferred staff approving sensitive changes for former domains. Run an explicit entitlement diff at cutover to revoke superseded approval groups and assign new scoped approvers.
- Consolidating reporting lines above ten direct reports during a reorganization leaves managers with insufficient weekly hours for performance reviews and unblocking escalations. Cap direct report spans within manageable coaching bounds and establish clear team lead boundaries before announcing changes.
