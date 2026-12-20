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
