---
id: knowledge-and-communication/research-and-analysis/benchmark-and-methodology-design
pillar: knowledge-and-communication
subdomain: research-and-analysis
tags: [benchmarks, evals, methodology, statistics, experimental-design]
---
# Domain Playbook: Benchmark and Methodology Design
*Covers: AI/software/system benchmarks, A/B or evaluation methodology specs, scoring harnesses, and reproducible experimental protocols.*

## Map
- **Construct Validity (Measure Matches Reality)**: Verify the benchmark metric genuinely measures the real-world capability or user outcome claimed, not a fragile proxy.
- **Dataset Hygiene & Contamination Controls**: Trace train/eval separation, deduplication, held-out private splits, and seed/randomization determinism.
- **Apples-to-Apples Baseline Harness**: Ensure all compared systems run under identical prompts, timeouts, hardware/compute budgets, retry rules, and post-processing.
- **Metric Floor, Ceiling & Variance Reporting**: Include baseline/random/human ceilings, confidence intervals across multiple seeds/runs, and cost/latency alongside accuracy.
- **Failure-Mode & Adversarial Slices**: Stratify scores across easy, hard, edge-case, and out-of-distribution slices so high easy-item averages don't mask catastrophic failures.

## Simulate
1. **Shortcut / Saturation & Leakage Audit**:
   - Check if trivial heuristics (longest answer, majority class, keyword overlap, public test-set memorization) achieve `> 30-50%` score above chance.
   - Check if top models already score `> 95%` (ceiling saturation—benchmark can no longer differentiate improvements).
2. **Sample Power & Noise Simulation**:
   - Using binomial SE `sqrt(p * (1 - p) / N)` at `p = 0.70`: for `N = 50` items, `95% CI ≈ ±12.7%`! Flag benchmarks claiming `2-3%` superiority ("System A 72% vs System B 70%") on `N < 300` items without paired significance tests (`McNemar / bootstrap`).
3. **Compute & Cost Parity Audit**: Verify System A isn't using `10x` inference tokens, best-of-16 sampling, or extra retrieval tools while Baseline B runs single-shot zero-tool default. Report Pareto frontier (`Quality vs. Latency/Cost`).
4. **Grader / Judge Calibration Check**: If using LLM-as-judge or human raters, check position-bias swapping (A/B vs B/A), verbosity bias, and inter-rater agreement (`Cohen's kappa >= 0.75`) against a gold-standard human subset (`>= 50` items).
5. **Reproducibility & Failure Accounting**: Verify timeouts, API errors, and malformed outputs count explicitly as scored failures (or reported separately as `Refusal/Error %`), never silently filtered out of the denominator.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
|---|---|---|
| Underpowered Leaderboard Noise | Claims SOTA win by +1.8% on 60 test cases | Difference is pure random seed variance |
| Dropped Timeout / Error Denominator | Excludes crashed/timed-out runs from mean score | Inflates fragile high-latency system above reliable baseline |
| Tuned Self vs. Default Baseline | Tunes own system heavily, runs rival on bad config | Produces invalid marketing numbers that fail in production |
| Judge Verbosity / Position Bias | LLM judge picks longer or first-position response | Rewards bloated fluff over concise accuracy |
| Benchmark Contamination | Public web crawl tasks memorized by models | Measures memorization rather than generalization |
| Single-Scalar Aggregation Trap | Averages safety, speed, and math into one index | Hides 0% safety or 40s latency inside good overall score |

## Edge Cases
- **Non-Deterministic Environment / Live API Drift**: Benchmark calls external live web APIs or non-pinned model snapshots, making results unrepeatable 30 days later.
- **Multi-Metric Tradeoff Inversion**: Variant optimizes primary metric (`Click-Through +8%`) while silently degrading guardrail metric (`Latency +400ms` or `Churn +3%`).
- **Format-Parsing Fragility**: Regex extractor fails on valid answer formatting (`"$1,200"` vs `"1200"`), scoring capable systems `0%` on parser quirks instead of reasoning.
- **Missing Seed / Split Stratification**: Unstratified small test split puts 80% of hard items in one fold, invalidating cross-validation comparisons.

## Personas
- **Hostile Rival Researcher**: Scrutinizes prompt parity, compute budgets, error bars, and dropped-sample denominators to debunk unfair claims.
- **Production Engineer**: Checks p95 latency, dollar cost per 1k queries, and worst-case tail failures before adopting a "winning" system.
- **Data Hygiene Auditor**: Hunts for duplicate questions, leaked answers, label errors, and brittle answer-extraction regexes.
- **Blind-Run Replicator**: Attempts to reproduce Table 1 from scratch using only the documented harness config and seeds.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
