---
id: knowledge-and-communication/research-and-analysis/decision-matrices-and-tradeoffs
pillar: knowledge-and-communication
subdomain: research-and-analysis
tags: [decision-matrix, tradeoffs, weighted-scoring, risk-analysis, strategy]
---
# Domain Playbook: Decision Matrices and Tradeoffs
*Covers: Vendor selection matrices, build-vs-buy analyses, strategic option evaluations, weighted scorecards, and scenario planning.*

## Map
- **Decision Statement & Hard Knockouts**: Separate non-negotiable pass/fail gates (compliance, budget ceiling, deadline, mandatory security) from weighted preference criteria.
- **Complete Option Set**: Include realistic alternatives (`Do Nothing / Defer`, `Incremental Fix`, `Buy/Partner`, `Build`), not a rigged "bad A vs. preferred B."
- **Independent Criterion Orthogonality**: Verify scoring criteria don't double-count the same factor under 3 synonyms ("low cost", "ROI", "maintenance savings" = 60% hidden cost weight).
- **Explicit Weighting & Scoring Anchors**: Define what `1 / 3 / 5` means objectively for every criterion before scoring options so evaluators can't reverse-engineer scores.
- **Reversibility & Pre-Mortem**: Classify one-way vs. two-way doors and attach a 12-month failure pre-mortem to the winning choice.

## Simulate
1. **Sensitivity / Weight-Perturbation Test**: Vary the top 2 criterion weights by `±10%` (e.g., `30% -> 20%` and `40%`) and test pessimistic `-1` score adjustments on uncertain assumptions. If the winner flips trivially on minor judgment tweaks, flag as a **dead-heat tie** requiring a tie-breaker criterion or pilot rather than fake math precision.
2. **Double-Counting Weight Audit**: Sum effective weights of correlated criteria (e.g., `Price 25% + TCO 15% + Implementation Cost 15% = 55%` cost bias). Collapse overlapping dimensions or rebalance explicitly.
3. **Knockout Gate Simulation**: Test an option that scores `5/5` on all soft UX criteria while failing a mandatory requirement (e.g., SOC2, hard budget cap). Verify weighted averaging doesn't let high soft scores mask a fatal disqualifier (`Knockout = Instant Fail`).
4. **Do-Nothing Baseline Check**: Verify the `Status Quo` option is scored honestly with both its real ongoing cost/risk AND its zero-migration-disruption advantage.
5. **12-Month Pre-Mortem Walkthrough**: Assume the winning option failed catastrophically 12 months later; check whether the decision memo defines leading warning indicators and a pivot/exit trigger.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
|---|---|---|
| Rigged / Reverse-Engineered Weights | Author picks winner first, tweaks weights to force it | Pseudo-quantitative theater; stakeholders distrust process |
| Double-Counted Criteria | "UX", "Ease of Use", "Adoption" each weighted 15% | Silently weights one trait at 45%, distorting tradeoff |
| Weighted Average Masking Fatality | Option fails hard legal/budget gate but wins avg 4.2 | Team selects an unshippable option |
| Unanchored 1-to-5 Scores | No rubric for what earns a `3` vs `5` | Two reviewers score identical vendors 2 and 5 randomly |
| False Precision Decimals | Reports `4.173 vs 4.168` from subjective guesses | Treats noisy estimates as definitive proof |
| Missing Switching / Exit Cost | Evaluates Day-1 features, ignores 24-month lock-in | Trapped in punitive renewal or painful migration later |

## Edge Cases
- **Multi-Stakeholder Preference Deadlock**: Engineering prioritizes latency (`weight 40%`), Sales prioritizes launch date (`weight 40%`); unaligned matrix hides political conflict behind averaged weights.
- **High-Variance Asymmetric Risk**: Option A has steady `70%` chance of modest win; Option B has `30%` chance of 10x win and `70%` chance of zero—expected-value averages mislead if downside ruins survival.
- **Correlated Uncertainty**: Three cost estimates all depend on the same unverified vendor volume discount; failure hits all three rows simultaneously.
- **Irreversible Type-1 Lock-In**: Short-term `5%` score lead hides massive lock-in penalty compared to a slightly lower-scoring modular option.

## Personas
- **Skeptical Finance / Ops Partner**: Immediately audits weight clustering, hidden TCO rows, and sensitivity flips.
- **Advocate Gaming the Scorecard**: Adds bespoke criteria (`must have dark mode widget`) tailored solely to their pet vendor.
- **Neutral Executive Tie-Breaker**: Needs the top 2 distinguishing tradeoffs and irreversible risks in 60 seconds, not a 40-row spreadsheet dump.
- **Future Maintainer Inheriting Choice**: Needs the exact assumptions and exit conditions recorded when conditions change 18 months later.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
