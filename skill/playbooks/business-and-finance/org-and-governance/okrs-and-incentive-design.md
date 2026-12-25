---
id: business-and-finance/org-and-governance/okrs-and-incentive-design
pillar: business-and-finance
subdomain: org-and-governance
tags: [okrs, incentives, metrics, goodhart-law, alignment]
file_types: ["*.xlsx", "*okr*", "*kpi*", "*commission*", "*incentive*"]
---
# Domain Playbook: OKRs & Incentive Design

*Covers: Company/team OKR trees, sales/bonus commission plans, KPI scorecards, and cross-functional incentive alignment.*

## Map
1. **Outcome vs. Output Separation**: Classify every Key Result as a measurable behavior/business change (`Reduce onboarding TTFV from 12m to 4m`) vs. disguised to-do task (`Launch new wizard`).
2. **Owner & Control Boundary**: Verify the assigned team actually controls the levers moving each KR (e.g., don't make Infra team own "Sales ARR" with zero direct influence).
3. **Counter-Metric Pairing**: Pair every aggressive growth/speed metric with a guardrail quality/margin metric (`New Demos Booked` paired with `Demo-to-SQL %` and `Discount Floor`).
4. **Comp & Bonus Linkage**: Trace how cash bonuses, commissions, and promo criteria interact with OKRs (`OKR != individual performance grade` unless deliberate).

## Simulate
1. **Goodhart's Law Gaming Audit**: Read every metric as a rational self-interested employee trying to hit `100%` bonus with minimum real effort:
   - `"Close 500 tickets/week"` -> agent splits 1 bug into 5 tickets and closes prematurely before fix verified.
   - `"Sign $500k new ARR"` with zero clawback -> AE signs 3-month-opt-out bad-fit buyers who churn at Day 91.
   - `"Ship 10 features"` -> engineering skips tests and splits 1 flow into 4 half-baked toggles.
2. **Cross-Team Collision Check**: Compare Sales, Product, CS, and Finance targets side-by-side; if Sales is rewarded purely on raw logos while CS is penalized on churn, Sales dumps terrible-fit customers onto CS!
3. **Stretch vs. Committed Ambiguity Test**: Verify whether `70%` achievement is celebrated (aspirational stretch) or punished (committed SLA/revenue target) — mixing both in one sheet breaks trust.
4. **Denominator & Attribution Audit**: Check whether two departments claim `100%` credit for the exact same metric win without baseline holdouts.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Disguised To-Do List KRs | "Ship V2 dashboard by March 31" | Team ships unused feature on March 30 and declares 1.0 |
| Single Metric Without Counter-Metric | Optimizing pure MQL volume or ticket speed | Junk leads flood AEs; tickets closed unresolved to boost SLA |
| Tying OKRs 1:1 to Bonus | 70% score cuts pay; 100% gets bonus | Teams sandbag easy targets; zero ambitious bets attempted |
| Unaligned Sales vs. CS Comp | AE paid upfront on uncollected, churn-prone ARR | High Year-1 churn; company pays commission on phantom revenue |
| 14 Objectives per Team | Every ongoing chore stuffed into quarterly OKRs | Zero focus; 80% of KRs silently forgotten by Week 5 |
| Orphaned Mid-Quarter Metrics | Metrics lack live dashboard or baseline number | End-of-quarter grading turns into subjective storytelling |

## Edge Cases
- **Clawback & Net-Paid Commission Rules**: Paying full annual commission on monthly or opt-out deals without 90-180 day clawback/collection gates encourages artificial pull-forwards.
- **Platform / Infra Invisible Work**: Forcing platform reliability teams into feature-style quarterly OKRs penalizes necessary multi-quarter debt paydown unless reliability/latency SLOs count natively.
- **Sandbagging Across Fiscal Boundaries**: Reps holding signed Q4 contracts until Jan 2 (or pulling Jan deals into Dec 30 with 40% discounts) distorts quarterly cadence unless accelerators are smoothed.
- **Startup Pivot Mid-Quarter**: Treating January OKRs as sacred when market feedback invalidates the thesis in February creates zombie execution.

## Personas
- **Quota-Maximizing Sales Rep**: Finds every loophole in accelerator tiers, discount approvals, and cancellation windows.
- **Sandbagging Team Lead**: Negotiates trivial KRs that guarantee 1.0 green status every quarter.
- **Cross-Functional Victim (CS/Support)**: Inherits churn bombs from unchecked Sales/Marketing volume incentives.
- **Data-Literal PM**: Measures exact dashboard baseline, counter-metrics, and data source before quarter kickoff.

## Line-Level & Implementation Checks
- **KR Weight Sum & Focus Cap**: Verify Objective/KR weights sum to `100%` (or `1.0`) per scope and each team carries `<= 3-5` Objectives with `<= 4` KRs each.
- **Outcome vs. Binary Output Audit**: Check every KR line item for a baseline value, target value, unit, and measurement deadline (`X -> Y by Date`), flagging binary launch tasks ("Ship V2").
- **Counter-Metric & Guardrail Pairing**: Verify every volume/speed KR or commission accelerator has an explicit paired quality/margin guardrail (e.g., `Demo-to-SQL %`, `Gross Margin Floor`, `Net Retention`).
- **Owner Controllability & Attribution**: Confirm the assigned owner role directly controls the input levers for each KR and no two teams claim `100%` duplicate credit without holdout rules.
- **Clawback & Fiscal Boundary Rules**: Check sales/bonus incentive tables for explicit collection/retention clawback windows (`90–180 days`), discount approval floors, and quarter-end pull-forward caps.
- **Stretch vs. Committed Tagging**: Verify every KR explicitly declares `committed` (`100%` expected) vs. `aspirational` (`70%` target) and is decoupled from 1:1 punitive bonus cuts.

## Verification Commands
```bash
# Verify OKR CSV weights sum to 100% (or 1.0) per team and check for missing baselines/targets
python3 -c "import glob, csv, collections; [print(f, {k: round(sum(v), 4) for k, v in collections.defaultdict(list, ((r.get('team',''), float(r['weight'])) for r in csv.DictReader(open(f)) if r.get('weight'))).items()}) for f in glob.glob('*okr*.csv')]"

# Scan OKR and incentive docs for ambiguous TBD baselines, missing data sources, or binary ship-only KRs
rg -ni "TBD|TODO|ship |launch |placeholder" *okr* *kpi* *commission* *incentive* *.md *.csv 2>/dev/null || true
```

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Quarterly OKRs Measuring Output Tasks Instead of Outcomes**: When key results track shipping features or holding meetings rather than measurable user or business behavior change, teams hit 100 percent of OKRs with zero impact; phrase key results as verifiable outcome deltas.
- **OKR Reviews Grading Effort Instead of Verifiable Outcomes**: Marking task completion checklists as key results rewards busy output such as shipped features or held meetings while leaving customer adoption and reliability flat. Rewrite key results as measurable outcome deltas with baseline values, target values, and verified data owners.
- **Tying Compensation Directly to Stretched OKRs Triggers Sandbagging**: Linking bonuses or promotion ratings directly to aspirational OKR completion percentages incentivizes teams to set easily achievable targets and avoid ambitious bets. Decouple stretched OKRs from compensation formulas and pair output key results with guardrail quality metrics.
- **Tying Compensation Directly to OKR Attainment**: Linking individual bonuses or promotions directly to OKR attainment incentivizes sandbagging safe, low-impact targets instead of pursuing ambitious outcomes. Decouple OKR scoring from compensation formulas and evaluate impact holistically.
- Assigning eight or more competing quarterly objectives to a single product team fragments execution capacity and guarantees partial completion everywhere. Limit each team to at most three clear objectives per quarter and push secondary maintenance into routine KPI health boards.
- Setting isolated department goals without shared guardrails encourages sales to close poor-fit accounts that later bloat support and churn metrics. Pair acquisition goals with 90-day retention or activation checks.
- Decouple aspirational OKR attainment scores from direct formulaic compensation payouts. Tying bonus formulas tightly to quarterly OKR percentages incentivizes teams to negotiate easy, low-risk goals instead of tackling ambitious strategic breakthroughs.
- Linking compensation bonuses directly to percentage OKR attainment incentivizes teams to negotiate trivially safe goals rather than ambitious stretch bets. Decouple OKR scoring from bonus payouts and reward learning transparency on high-leverage targets.
- Assigning eight or more quarterly objectives per team fragments focus and turns OKRs into ignored status checklists; cap every team at two to three ranked objectives with measurable key results.
- Coupling quarterly bonus payouts one-to-one with aggressive OKR attainment incentivizes teams to negotiate artificially easy targets and conceal downside risk. Decouple ambitious goal-setting from bonus formulas and evaluate performance using holistic context and business outcomes.
- Allow explicitly documented mid-quarter OKR amendments whenever leadership pivots top company priorities rather than grading teams on canceled objectives. Frozen obsolete metrics incentivize wasting capacity on low-priority work just to hit green scores.
- Pair quantitative OKR scorecards with a brief qualitative check covering team sustainability, technical debt, and customer trust. Short-term green targets achieved through burnout or cutting corners damage next-quarter output.
- Writing key results as task outputs such as ship feature X rewards busywork even if customer metrics stay flat; frame key results as measurable behavioral or business outcomes paired with counter-metrics to prevent gaming.
- When key results simply list features to ship instead of measurable outcomes, teams hit 100 percent completion while target metrics stay flat; rewrite each KR as a baseline-to-target change in user or system behavior.
- Framing key results as binary project deliverables lets teams mark 100 percent attainment while underlying metrics remain flat. Tie key results to measurable baseline-to-target outcome shifts.
- Defining Key Results as shipped project milestones rather than measurable changes in customer or operational metrics rewards output completion without validating impact. Rewrite every binary deliverable into a baseline-to-target metric paired with a guardrail indicator.
- When departments list eight to twelve simultaneous objectives, nothing receives protected execution bandwidth; cap each team at three objectives with measurable key results per quarter.
- When quarterly OKR scores determine compensation directly, teams set safe low-bar targets to protect payouts instead of stretching; decouple OKR grading from direct bonus formulas and reward candid learning.
- Handing down rigid quarterly key results purely from executive offsites leaves delivery teams disconnected from customer context and unmotivated to defend unfeasible targets. Pair top-down strategic direction with bottom-up key-result proposals negotiated collaboratively before locking quarterly commitments.
- Updating quarterly objectives with self-assigned color dots instead of actual baseline-to-target numbers conceals drifting reality until week twelve. Pair every status color with the current raw metric value.
- Drafting quarterly goals without a scheduled week-six check-in lets blocked initiatives drift silently until end-of-quarter postmortems. Review confidence scores midway to reallocate help before deadlines hit.
- Coupling annual cash bonuses linearly to OKR completion percentages encourages low-risk sandbagged goals that halt stretch innovation. Decouple OKR scoring from compensation formulas.

- Grade aspirational OKRs on a 0.0 to 1.0 scale where 0.6 to 0.7 indicates healthy stretch, and keep OKR scores decoupled from direct compensation or promotion ratings; tying pay to OKRs induces sandbagging and penalizes ambitious targets.
- When quarterly tracking templates default key result starting values to zero rather than the measured pre-quarter baseline, metrics that begin high appear near target immediately and mask stagnation. Record an explicit baseline snapshot before scoring opens and compute progress strictly against the delta.
- Tying variable compensation to an all-or-nothing threshold on quarterly key results encourages teams to set conservative targets and defer deals across quarter boundaries. Separate aspirational objectives from compensation formulas and use smooth linear payout curves where incentives apply.
