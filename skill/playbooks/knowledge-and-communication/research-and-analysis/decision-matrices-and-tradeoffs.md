---
id: knowledge-and-communication/research-and-analysis/decision-matrices-and-tradeoffs
pillar: knowledge-and-communication
subdomain: research-and-analysis
tags: [decision-matrix, tradeoffs, weighted-scoring, risk-analysis, strategy]
file_types: ["*.xlsx"]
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

## Line-Level & Implementation Checks
- **Weight Sum Invariant (`1.0` / `100%`)**: Sum every criterion weight column in Markdown tables and CSV/XLSX sheets; reject any matrix where weights do not sum exactly to `1.0` or `100%` (within `±0.001` rounding).
- **Weighted Score Arithmetic Verification**: Recompute `sum(weight_i * score_i)` row-by-row for every option to catch manual spreadsheet/Markdown arithmetic drift or stale totals after a weight edit.
- **Hard Knockout Gate Separation**: Verify pass/fail constraints (compliance, budget ceiling, deadline) are evaluated *before* weighted scoring so a `5/5` soft score cannot mask a `FAIL` knockout.
- **Rubric Anchor Presence (`1 / 3 / 5`)**: Check that every criterion row has explicit objective anchor definitions for `1`, `3`, and `5` rather than uncalibrated subjective stars.
- **Correlated Criteria & Status-Quo Baseline**: Confirm no two criteria measure the same underlying cost/UX factor without explicit weight splitting, and verify `Do Nothing / Status Quo` appears as a scored column.
- **False-Precision Rounding**: Flag scores reported to 2+ decimal places (`4.173 vs 4.168`) when inputs are integer `1–5` subjective ratings.

## Verification Commands
- `python3 -c "import csv; rows=list(csv.DictReader(open('matrix.csv'))); w=sum(float(r['weight']) for r in rows); assert abs(w-1.0)<1e-6 or abs(w-100.0)<1e-6, f'Bad weight sum: {w}'"` — verifies decision-matrix weights sum to `1.0` or `100%`.
- `markdownlint *.md` — checks Markdown table alignment and heading structure in tradeoff memos.
- `rg -n "TBD|\?\?\?|0\.00" *.md *.csv 2>/dev/null || true` — flags unpopulated criterion scores or placeholder weights.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Weighted Decision Matrix Double-Counts Correlated Criteria**: Including closely overlapping attributes as separate rows in a weighted scoring matrix silently amplifies one factor and distorts objective trade-off comparisons. Group correlated sub-criteria under a single normalized parent weight and run a quick sensitivity check on the top weights.
- **Decision Matrix Lacking Must-Have Pass-Fail Knockouts**: Scoring candidate options purely on weighted averages lets a strong score in nice-to-have features mask a fatal failure in a mandatory security, legal, or budget constraint. Screen options against explicit binary must-have knockout gates before computing weighted tradeoff scores.
- **Decision Matrix Tweaking Weights to Fit Pre-Selected Winner**: When a weighted decision matrix adjusts criterion weights after scoring options so a favored vendor wins, the exercise becomes post-hoc rationalization; lock criteria and weights before scoring any candidate.
- **Unweighted Decision Matrices Masked by Trivial Criteria**: Scoring vendor or architecture options with equal weights across trivial conveniences and mission-critical requirements lets minor perks outscore fatal blockers. Assign normalized importance weights and apply hard pass-fail dealbreaker gates first.
- **Decision Matrix Equal Weighting Distortion**: Evaluating vendor selection decision matrices with equal weighting assigned to all criteria distorts strategic priorities. Assign weighted importance coefficients summing to 1.0 based on business critical path items.
- Treating easily reversible experiments with the same heavy committee scoring matrix as irreversible platform lock-ins slows execution velocity needlessly. Classify choices explicitly as reversible two-way doors or irreversible one-way doors and scale analysis rigor to match reversibility.

