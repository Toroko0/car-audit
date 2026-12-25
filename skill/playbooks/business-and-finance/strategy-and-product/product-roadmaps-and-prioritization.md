---
id: business-and-finance/strategy-and-product/product-roadmaps-and-prioritization
pillar: business-and-finance
subdomain: strategy-and-product
tags: [roadmap, prioritization, critical-path, capacity, scope-creep]
file_types: ["*.xlsx", "*roadmap*", "*prioritization*"]
---
# Domain Playbook: Product Roadmaps & Prioritization

*Covers: Quarterly product roadmaps, feature prioritization frameworks, release plans, and build-vs-buy decisions.*

## Map
1. **Outcome Anchor**: Tie every roadmap item to one measurable product or business metric (activation, NRR, latency, COGS reduction) rather than feature shipping count.
2. **Capacity Pool**: Partition total engineering/design weeks into New Bets, Core Reliability/Debt, Customer Commitments, and Unplanned Interrupts.
3. **Dependency Graph**: Map cross-team blockers (schema migrations, mobile app review, partner APIs, legal sign-off) along the critical path.
4. **Confidence & Discovery Gate**: Separate validated bets (customer evidence/prototype) from unvalidated hypotheses requiring spike/discovery before build commitment.
5. **Stop-Doing List**: Record what is explicitly deferred or cut to fund top-3 priorities.

## Simulate
1. **Real Capacity Math**: Compute net build capacity after subtracting realistic overhead:
   - `Net_Weeks = Headcount * 13 * 0.70 (holidays/PTO/on-call/KTLO) - Committed_Bugs`.
   - Flag immediately if committed roadmap items sum to `> 80%` of `Net_Weeks` (leaves zero buffer for integration testing or slip).
2. **30% Critical-Path Slip Test**: Delay the highest-risk dependency by `30%`; check whether launch dates, marketing campaigns, or enterprise contract SLAs breach.
3. **RICE / Scoring Gaming Check**: Audit prioritization scores where `Reach` or `Impact` is inflated `5x` by exec intuition while `Effort` ignores QA, docs, migration, and support enablement.
4. **Milestone N -> N+1 Readiness**: Verify analytics instrumentation, billing hooks, and rollback flags ship *before* or *with* GA, not as "fast-follow" tickets that never get scheduled.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| 100% Utilized Roadmap | Every engineer booked 13/13 weeks | Single 2-week bug cascades across entire quarter's promises |
| Sales-Driven One-Offs | "Build feature X to close 1 prospect" | Bloats codebase; prospect churns or stalls anyway |
| Missing KTLO & Tech Debt | Zero allocation for upgrades/incidents | Velocity halves over 3 quarters; incident rate spikes |
| Date-Driven Without Scope Flex | Fixed launch date AND fixed feature list | QA skipped; broken migrations and hotfix loops post-launch |
| Build-When-Buy Exists | Custom auth, billing, or CMS on core team | Burns 4 months on non-differentiating commodity plumbing |
| Orphaned Analytics & Rollout | "Ship v1, instrument telemetry in Q+1" | Zero proof feature moved the target metric; zombie code stays |
| HiPPO Scoring Override | RICE scores ignored for unvalidated exec pet | Demoralizes discovery; high-effort low-adoption launches |

## Edge Cases
- **Contractual Feature Commitments**: Features promised in signed SOWs carry penalty/refund risk; segregate them explicitly from discretionary bets with hard dates.
- **Platform Migration Trap**: Concurrent feature shipping on both v1 and v2 architectures doubles QA matrix and stalls cutover indefinitely.
- **Parallel Launch Bottleneck**: Mobile store review (`2-7` days) or partner certification can block web/API coordinated releases if omitted from critical path.
- **Zombie Beta Features**: Features stuck in "beta" for >6 months consume support and test overhead without clear graduation or kill decision.

## Personas
- **Overcommitted PM**: Packs 18 weeks of estimates into a 12-week quarter hoping parallelization saves the date.
- **Skeptical Staff Engineer**: Flags unbudgeted schema migration, backwards compatibility, and test-matrix explosion.
- **Enterprise Account Exec**: Demands immediate roadmap slot for a single `$80k` prospect's niche integration.
- **Support & CS Lead**: Absorbs undocumented edge cases and missing admin tools after "MVP" ships.

## Line-Level & Implementation Checks
- **Capacity Sum <= 80% Net Weeks**: Verify `Sum(Committed_Item_Weeks) <= 0.80 * (Headcount * 13 * 0.70 - Committed_Bugs)` so quarters are not booked at 100% gross weeks.
- **Per-Item Owner, Metric & Cut Line**: Check every roadmap row has a single DRIs/owner role, one target metric (`NRR`, `activation`, `latency`, `COGS`), and an explicit "Stop-Doing / Deferred" list.
- **Effort Includes QA, Migration & Telemetry**: Confirm effort estimates include schema migration, backwards compatibility, analytics instrumentation, and rollback flags — not just feature coding days.
- **Critical-Path Dependency Dates**: Verify cross-team blockers (mobile app review `2–7d`, partner API, SOC2/legal sign-off) have explicit lead-time buffers before external launch dates.
- **Contractual SOW Segregation**: Confirm SOW-committed items are tagged separately from discretionary bets with hard penalty/refund dates highlighted.

## Verification Commands
```bash
# Check roadmap CSV/MD files for unestimated items, TBD owners, or missing target metrics
rg -n "TBD|TODO|FIXME|unassigned|#REF!|#DIV/0!" *.csv *.md 2>/dev/null || true

# Check XLSX roadmap/capacity sheets for formula errors
python3 -c "
import glob, openpyxl
for p in glob.glob('*.xlsx'):
    wb = openpyxl.load_workbook(p, data_only=True)
    for s in wb.sheetnames:
        ws = wb[s]
        for r in range(1, ws.max_row+1):
            for c in range(1, ws.max_column+1):
                v = ws.cell(r, c).value
                if isinstance(v, str) and v.startswith('#'):
                    print(f'ERROR {p}!{s} R{r}C{c}: {v}')
"
```

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Product Roadmap Driven by Single-Customer Escalations**: When a product roadmap prioritizes bespoke features for one loud prospect without validating broader segment demand, the product fragments into one-off toggles; require multi-customer evidence or funded custom-services scoping.
- **Bespoke Prospect Requests Hijacking Core Roadmap**: Committing to bespoke one-off features for a single enterprise prospect turns a scalable SaaS roadmap into custom agency work with permanent maintenance debt. Accept custom requests only when generalized into reusable platform capabilities.
- **Shipping Experiments Without Post-Launch Kill Criteria**: Launching new product bets without pre-agreed 90-day adoption thresholds and sunset criteria leaves low-usage zombie features accumulating permanent maintenance debt. Define explicit kill criteria before engineering starts.
- Booking 100 percent of sprint capacity to external customer features starves reliability, upgrades, and tooling until outages halt feature delivery; reserve a standing fifteen to twenty percent capacity slice for maintenance and tech debt.
- Scheduling 100 percent of team capacity onto committed roadmap features turns every surprise incident or scope discovery into a public miss. Reserve 15 to 20 percent buffer for maintenance and learning.
- Publishing hard external launch dates on roadmap slides before validating technical feasibility and customer discovery locks teams into rushing fragile releases or burning credibility on repeated slips. Separate committed delivery targets from exploratory now-next-later discovery themes.
- Committing a full year of fixed feature outputs before running problem discovery locks engineering into low-impact requests; organize roadmaps around prioritized outcome themes and validate top bets with lightweight prototypes first.
- Anchor every committed roadmap item to a measurable target outcome and a post-launch review date rather than shipping fixed feature lists alone. Date-driven output roadmaps reward delivery volume even when shipped features fail to move retention or revenue.
- When publishing rigid quarter-by-quarter delivery dates prior to technical discovery, estimates lock in prematurely and force rushed compromises; frame outer horizons as outcome themes rather than fixed ship dates.
- Separate unvalidated discovery initiatives into now-next-later time horizons instead of binding exact release dates before technical scoping completes. Premature external dates force teams to ship half-baked prototypes to save face.
- Scheduling multi-month engineering builds before testing clickable mockups with target buyers risks shipping polished features nobody adopts. Run cheap discovery prototypes before committing full build capacity.
- Marking too many concurrent roadmap items top priority hides true tradeoff ordering and forces individual contributors to guess what slips. Enforce a strict numbered stack rank with one clear item one.
- Ranking roadmap bets purely by recent sales escalations optimizes for one-off bespoke features while starving reusable platform leverage across the broader market. Gate requests through target-segment fit, frequency of pain, and opportunity-cost comparison against strategic bets.
- Committing 100 percent of quarterly engineering capacity to net-new features with no reserved budget for reliability, upgrades, and defect reduction causes unplanned work to crowd out roadmap delivery. Earmark an explicit maintenance allocation before ranking feature bets.
- Celebrating shipped features solely by launch date leaves product teams shipping bloated workflows that never move activation, retention, or revenue metrics. Frame roadmap bets as outcome hypotheses paired with target metrics and post-launch review dates to iterate or prune failures.
- Validate whether your specific customer segment actually asks for a rival's headline feature before allocating sprint capacity to parity clones. Reactive roadmap copying dilutes differentiation and wastes engineering focus.
- Allowing high RICE confidence scores without linked customer evidence lets pet projects outrank validated retention fixes. Map each confidence tier to concrete evidence such as interviews, logs, or tests.
- When prioritization frameworks produce clustered scores without a predefined tie-breaker, teams reopen settled debates every sprint; declare one overriding quarterly constraint such as reliability or retention before scoring begins.
- Moving features straight to Done upon release without verifying real usage masks unloved complexity that slows future development. Attach a target adoption check thirty days post-launch.
- When custom requests from one assertive customer hijack sprint capacity, general product cohesion erodes into brittle special cases; weigh feature demand by count of affected accounts and strategic fit.

- Score roadmap initiatives with measured Reach over a fixed window, Impact on a discrete scale, Confidence capped by evidence quality (not intuition), and cross-functional Effort in person-months; explicitly override rankings only for hard dependencies or compliance obligations.
- Dividing cost of delay by near-zero job size estimates lets trivial tweaks jump ahead of foundational bets. Enforce a minimum effort floor and bucket tiny tasks into a separate fast-track quota before ranking roadmap items.
- Pulling a flagship initiative from a quarterly roadmap without notifying sales enablement, docs, and billing teams leaves orphaned launch assets and stale customer commitments. Run a cross-functional rollback checklist whenever a committed item is deferred.
- When teams rank backlog items during weekly triage without aging or impact thresholds, the most recent customer escalation silently displaces higher-value multi-quarter initiatives. Score every incoming item against fixed quarterly outcome criteria and require explicit trade-off sign-off before swapping committed work.
- Targeting major product rollouts right before holiday or fiscal quarter-end change freezes eliminates safe rollback windows when post-launch defects appear. Schedule staged rollouts with at least one full buffer week before any freeze deadline.
