---
id: business-and-finance/org-and-governance/org-reorgs-and-team-topologies
pillar: business-and-finance
subdomain: org-and-governance
tags: [org-design, reorgs, team-topologies, ownership, communication]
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

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
