---
id: business-and-finance/strategy-and-product/business-models-and-gtm
pillar: business-and-finance
subdomain: strategy-and-product
tags: [business-model, go-to-market, assumptions, unit-economics, pre-mortem]
file_types: ["*.pptx", "*gtm*", "*business-plan*"]
---
# Domain Playbook: Business Models & GTM

*Covers: Business plans, GTM launch decks, monetization theses, market sizing, and strategic initiative proposals.*

## Map
1. **Value & Capture Loop**: Trace who gets value, who pays (buyer vs. end-user split), and when cash is collected vs. cost incurred.
2. **Channel-to-ACV Alignment**: Map every GTM motion (PLG self-serve, inside sales, enterprise field, channel) against ACV, sales cycle length, and onboarding cost.
3. **Milestone Dependency Chain**: List Milestone `N -> N+1` prerequisites (product readiness, compliance certs, reference logos, hiring) and verify inputs exist before outputs are promised.
4. **Assumption Inventory**: Extract the top 3-5 load-bearing assumptions (conversion rate, CAC, churn, sales cycle, gross margin) and mark whether each is observed or assumed.
5. **Do-Nothing Baseline**: Record the counterfactual (status quo spreadsheets, incumbent manual workflow, or delaying launch by 2 quarters) to prove net switching surplus.

## Simulate
1. **Top-3 Pessimistic Stress Test**: Simultaneously degrade the top 3 assumptions (e.g., `2x` CAC or sales cycle, `0.5x` win rate, `+50%` churn) and compute payback period and cash trough:
   - Rule of thumb: Self-serve PLG needs `ACV >= $500` or near-zero touch; inside sales requires `ACV >= $5k` and `CAC Payback <= 12 mo`; enterprise field (`> $50k` ACV) requires `6-12 mo` runway buffer before first closed-won revenue.
   - Check double-counting: ensure `TAM -> SAM -> SOM` does not multiply overlapping segments and LTV uses gross margin (`LTV = (ARPA * GrossMargin%) / Churn%`), never raw revenue.
2. **12-Month Pre-Mortem**: Assume the GTM launch missed target by `70%` at Month 12; trace the single bottleneck (channel saturation, procurement stall, unpriced support burden, or buyer/user mismatch).
3. **Competitor & Supplier Counter-Response**: Simulate incumbent retaliation (`-30%` bundling discount, API deprecation, exclusive lock-in) and verify whether the model still clears `>= 60%` SaaS or `>= 30%` services gross margin.
4. **Kill / Pivot Criteria Check**: Verify explicit quantitative stop-loss gates exist (`< X` qualified pipeline or `> Y` payback after `N` weeks triggers scope freeze or segment switch).

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Enterprise Motion on SMB ACV | Field AEs/SEs assigned to `$100/mo` deals | CAC exceeds 36-month LTV; burn spikes per new customer |
| Double-Counted TAM/Pipeline | Bottom-up reps + top-down % combined | Revenue forecast off by `3-10x`; premature headcount hiring |
| Buyer-User Split Blindness | End-user loves tool; CFO/IT has no ROI story | High free signups, near-zero paid conversion at procurement |
| Unsequenced Milestone Chain | GTM launch in Q2 before SOC2/API ready in Q3 | Pipeline stalls in security review; paid leads expire unused |
| LTV on Gross Revenue | Ignoring hosting, COGS, support, payment fees | Overstates sustainable CAC ceiling; cash burn hidden by growth |
| Zero Competitor Response | Static spreadsheet assumes rivals hold price | Margin collapses when incumbent bundles feature for free |
| Missing Do-Nothing Baseline | ROI ignores switching effort and migration risk | Buyers stick with free spreadsheets despite 20% time savings |

## Edge Cases
- **Multi-Sided Chicken-and-Egg**: Monetizing both supply and demand at Day 1 stalls liquidity; verify which side is subsidized first and what metric triggers take-rate activation.
- **Services Masquerading as SaaS**: Custom onboarding or manual ops per tenant drops true gross margin below `50%`; audit labor hours per `$1k` ARR.
- **Platform Dependency Risk**: Single distribution channel (marketplace app store, single ad network, single LLM provider) exceeding `60%` of acquisition creates existential policy/pricing fragility.
- **Year-2 Renewal Cliff**: Discounted pilot contracts (`50%` off Year 1) without explicit Year-2 step-up acceptance cause mass churn at Month 13.

## Personas
- **Skeptical CFO**: Audits gross-margin-adjusted LTV, working-capital timing, and downside cash trough under `0.5x` win rate.
- **Incumbent Product VP**: Simulates bundling the core feature for free inside an existing suite contract.
- **Enterprise Procurement Gatekeeper**: Blocks deals lacking security artifacts, predictable renewal caps, or clear budget owner.
- **Overloaded GTM Lead**: Surfaces conflicting priorities across too many ICP segments with insufficient SDR/enablement capacity.
- **Status-Quo Buyer**: Prefers doing nothing unless pain exceeds `3x` the migration effort and political risk.

## Line-Level & Implementation Checks
- **Assumption Tagging (`Observed` vs. `Assumed`)**: Verify every cell/bullet citing conversion rate, CAC, ACV, churn, or sales cycle explicitly states whether it is observed historical data or an unvalidated assumption.
- **LTV & Payback Formula Consistency**: Check `LTV` uses `(ARPA * Gross_Margin%) / Churn%` (never raw revenue) and `CAC_Payback` uses gross-margin-adjusted ARPA with consistent monthly/annual time units.
- **Milestone Prerequisite Ordering**: Trace every `Q1 -> Q4` milestone row to confirm prerequisites (SOC2, billing integration, hiring ramp) land *before* dependent revenue targets begin.
- **TAM/SAM/SOM Non-Overlapping Math**: Verify bottom-up `SOM = Target_Accounts * ACV * Capture%` reconciles with pricing tiers and does not double-count overlapping segments.
- **Stop-Loss & Kill Gate Thresholds**: Confirm each GTM bet names a specific numerical threshold (`< X` SQLs or `> Y mo` payback at `Week N`) and who owns the pause/pivot decision.

## Verification Commands
```bash
# Check GTM plans/memos for unresolved placeholders, TODOs, or untagged assumptions
rg -n "TODO|TBD|FIXME|\?\?\?|\[Insert" *.md 2>/dev/null || true

# Verify relative links and image/model references in GTM markdown docs resolve on disk
python3 -c "
import glob, os, re
for p in glob.glob('*.md'):
    for m in re.finditer(r'\[[^\]]+\]\(([^)#]+)\)', open(p).read()):
        target = m.group(1)
        if not target.startswith('http') and not os.path.exists(target):
            print(f'BROKEN LINK in {p}: {target}')
"
```

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Early GTM Targeting Five Verticals Simultaneously**: When an early-stage GTM plan pitches five unrelated industry verticals with a small team, messaging stays generic and reference customers never compound; win one narrow beachhead segment before expanding adjacently.
- **GTM Strategy Assuming Viral Self-Serve Converts Enterprise Buyers**: Relying strictly on frictionless self-serve signups to close large enterprise contracts ignores procurement, security review, SSO, and multi-stakeholder approval workflows. Pair product-led acquisition funnels with a dedicated sales-assisted expansion track once organizational usage hits team thresholds.
- **Premature Enterprise Pivot Before Core Product-Market Fit**: Pursuing custom enterprise contracts before establishing repeatable retention in the core segment fragments engineering across bespoke SLAs and compliance work. Validate repeatable core retention before committing to enterprise-only features.
- Launching discounted direct online self-serve plans alongside reseller or agency partners without clear deal-registration protection cannibalizes partner margins and kills indirect pipeline overnight. Align channel discounts, customer-size boundaries, and deal-registration rules across direct and partner teams.
- Continuously adding new features without pruning legacy ones increases cognitive load, making the product harder to learn and ironically decreasing the perceived value of the software. Fix: Implement a strict 'one-in, one-out' feature policy or bury advanced features behind progressive disclosure menus to maintain a clean default UX.
- Introducing a highly requested 'Lite' or free tier that includes the core value proposition of the premium product triggers massive downgrades from existing paying users. Fix: Strictly gate the core utility or implement severe usage limits (e.g., watermark, max 3 projects) on the free tier to ensure it only acts as an acquisition funnel, not a replacement.
- Prioritizing the product roadmap based purely on the volume of feature requests in support tickets or community forums leads to building niche features for power users that alienate the silent majority. Fix: Cross-reference vocal feature requests with quantitative usage data and validate with user testing on the broader, silent user base before committing engineering resources.
- Leaving beta waitlist subscribers completely silent for months turns eager early adopters into unsubscribes when invites finally ship. Send concise monthly build updates or shorten batch invite cadence.
- Tie free-tier usage limits to natural growth milestones such as team seats, export volume, or collaboration workflows rather than crippling core single-player utility. Poorly placed paywalls either fail to convert or kill organic word-of-mouth early.
- Giving away core power-user workflows permanently inside a generous free tier satisfies heavy teams indefinitely while leaving revenue unable to cover hosting and support costs. Gate team collaboration, audit governance, and high-scale automation behind natural paid upgrade thresholds.
- Designing default onboarding around requests from hyper-technical alpha testers adds niche toggles that overwhelm typical mainstream buyers. Segment feedback by ICP fit before locking general-availability defaults.
- Focus initial go-to-market launches on one tightly defined ideal customer profile and concrete painful use case before expanding messaging horizontally. Broad multi-persona taglines resonate weakly with every audience.
- Launching paid social, outbound sales, partnerships, and SEO simultaneously with a tiny team spreads learning thin so no channel clears repeatable economics; prove repeatable conversion in one primary channel before adding a second.
- Asking one small team to simultaneously optimize product-led self-serve onboarding and long-cycle enterprise RFP sales stretches marketing, pricing, and support in opposite directions. Sequence one primary go-to-market motion until repeatable payback is proven before layering a secondary motion.
- Sizing freemium allowances high enough to satisfy commercial teams permanently stalls paid conversions and inflates infrastructure costs. Gate paid upgrades around natural team collaboration or scale milestones.
- Align enterprise outbound pushes and annual renewal timing with target buyers' fiscal-year planning windows rather than launching cold campaigns during locked budget freezes. Off-cycle pitches stall despite strong product fit.
- Announcing major product launches externally before briefing support and sales teams creates slow ticket queues and contradictory answers to early adopters; complete internal enablement and FAQ docs one week before public launch.
- Launching a new product aimed at every company size and industry blurs landing page copy and lengthens sales cycles. Narrow initial GTM messaging to one concrete buyer segment with urgent acute pain.
- When an early launch markets simultaneously to individual hobbyists and enterprise procurement teams, messaging and pricing confuse both; pick one primary beachhead segment until repeatability is proven.
- Launching a new product with split messaging aimed equally at individual hobbyists and regulated enterprises leaves neither segment clearly served and confuses sales qualification. Commit the initial go-to-market wedge to one focused ideal customer profile before expanding.
- Pricing plans that double monthly charges the instant an account crosses a single seat or usage threshold penalize expanding customers and drive sudden cancellations. Smooth tier transitions with marginal overage pricing and send proactive alerts at eighty percent of capacity.
- Monetization models that jump buyers into much higher pricing tiers at a single unit boundary without advance alerts create sudden bill shock and immediate churn. Publish exact tier thresholds, automated warnings at 80 percent utilization, and opt-in hard caps or grace bands.
- When commercial proposals default to silent auto-renewal without advance customer notices, surprise charges trigger disputes and permanent brand churn. Send explicit renewal reminders at least 30 days prior to the opt-out cutoff and document cancellation steps clearly on the order form.
- When a self-serve go-to-market plan launches a default free tier with uncapped compute or storage limits, non-paying accounts drive runaway infrastructure costs and delay conversion. Set explicit resource ceilings and clear upgrade prompts inside the free plan from day one.
- Paying resellers high first-year acquisition commissions that drop steeply at renewal silently incentivizes churn and re-signing under new accounts. Align renewal incentives with net revenue retention and model multi-year unit economics before launching partner tiers.
