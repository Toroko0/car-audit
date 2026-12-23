---
id: knowledge-and-communication/research-and-analysis/benchmark-and-methodology-design
pillar: knowledge-and-communication
subdomain: research-and-analysis
tags: [benchmarks, evals, methodology, statistics, experimental-design]
file_types: ["*.py", "*.json", "*.yaml"]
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

## Line-Level & Implementation Checks
- **Pinned Model & Seed Determinism**: Inspect runner configs (`*.yaml`, `*.json`, `*.py`) to verify model identifiers use immutable snapshot IDs (not floating aliases like `gpt-4o` or `latest`) and explicit `seed` / `temperature=0` values are recorded.
- **Error & Timeout Denominator Accounting**: Check scoring scripts to ensure `None`, empty strings, `TimeoutError`, and HTTP `429/5xx` exceptions are scored as `0` (or tracked in `error_rate`) rather than skipped via `continue` or `dropna()`.
- **Train/Eval Leakage & Exact-Match Normalization**: Verify answer-extraction regexes normalize whitespace, currency symbols (`$1,200` vs `1200`), and casing identically across all compared systems, and confirm zero overlap between few-shot exemplars and test IDs.
- **Paired Significance & Confidence Intervals**: Check summary tables and plots for `95% CI` or standard error bars across `>= 3` seeds and paired statistical tests (`McNemar` / `bootstrap`) whenever claimed deltas are `< 5%`.
- **Compute & Token Budget Parity**: Inspect prompt templates and `max_tokens` / `n_samples` / tool-call limits across systems to confirm baselines are not artificially throttled while the proposed system uses best-of-N or extra retrieval hops.
- **Judge Prompt Position & Verbosity Controls**: For LLM-as-judge harnesses, verify A/B order randomization (swapped pairs averaged) and rubric instructions penalizing filler length.

## Verification Commands
- `python3 -c "import json, glob; [json.load(open(f)) for f in glob.glob('**/*.json', recursive=True)]"` — validates benchmark config and result JSON files parse cleanly.
- `python3 -c "import csv, glob; [print(f, sum(1 for _ in csv.DictReader(open(f)))) for f in glob.glob('**/*.csv', recursive=True)]"` — checks CSV dataset/result row counts for unexpected dropped samples.
- `rg -n "temperature|seed|model|max_tokens" . 2>/dev/null || true` — audits runner scripts and YAML/JSON configs for unpinned model names or missing seeds.
- `pytest -q` — runs harness unit tests for answer-extraction regexes, timeout handling, and metric aggregation.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Benchmark Results Reported Without Warmup or Variance Bounds**: Publishing single-run performance benchmarks without discarding cold-start warmup iterations or reporting variance hides noisy outliers and misleads architecture choices. Run multiple steady-state trials, report median and tail percentiles alongside confidence intervals, and document exact hardware and version specs.
- **Benchmark Report Showing Means Without Variance or Tail**: When a benchmark table reports only arithmetic means across trials without standard deviation, sample size, or p95/p99 tail percentiles, noisy outliers mask regressions; publish median, variance, and trial count alongside means.
- **Benchmark Comparison Across Uncontrolled Environments**: When baseline and candidate benchmarks run on different hardware tiers, thermal states, or dataset versions, observed speedups reflect environment noise; pin hardware, warm-up runs, and dataset hashes.
- **Asymmetric Tuning in Comparative Benchmarks**: Tuning a proposed system extensively while evaluating competing baselines on untuned default configurations invalidates benchmark comparisons. Allocate equal tuning budgets and identical hardware limits across all compared methods.
- **System Benchmark Warm-Up Run Omission**: Running system performance benchmarks without initial warm-up iterations measures cold-cache initialization latency rather than steady-state throughput. Execute warm-up runs before recording benchmark latency statistics.
- **Vendor Benchmarks Run on Asymmetric Hardware Profiles**: Comparing published throughput numbers across tools tested on different CPU generations, memory tiers, or dataset distributions yields apples-to-oranges rankings that collapse in production. Re-run reproducible benchmarks on identical matched instances using your real query mix and cardinality.
- Measuring database or web performance solely on flushed empty caches ignores realistic steady-state hit ratios and exaggerates worst-case disk latency. Report both cold-cache and warm-cache distributions separately alongside realistic working-set sizes.
- Continuously checking A/B test results and stopping the experiment the moment a statistically significant p-value is reached guarantees false positives due to p-hacking. Fix: Pre-register the required sample size based on a power analysis and strictly lock the dashboard until the statistical power threshold is met.
- Reporting on a blended macro-metric trend without segmenting by underlying cohorts masks Simpson's Paradox, where the trend completely reverses in every subgroup. Fix: Always stratify observational data by key confounding variables (e.g., department, region, user tier) before presenting macro trends to stakeholders.
- Training a predictive churn model exclusively on data from active, successful users ignores the traits of churned users, causing severe survivorship bias. Fix: Always sample the training dataset from the entire historical population, explicitly including failures and churned cohorts, to identify causal differences.
- Measuring endpoint speeds strictly over localhost loopback ignores TLS setup, cross-region routing, and real client RTT overhead. Include realistic wide-area network latency in user-facing performance tests.
- When evaluating competing tools strictly on elapsed runtime, heavy in-memory winners crash unexpectedly on larger real-world inputs; record peak RSS memory alongside latency across realistic data scales.
- When reporting latency comparisons from a single run, transient CPU throttling or garbage collection skews winners randomly; execute repeated trials and compare median plus dispersion across runs.
- When running comparative benchmarks on laptops or noisy shared hosts, thermal throttling and neighbor workloads skew results unpredictably; execute comparisons on pinned dedicated hardware under consistent power modes.
- When benchmarking queries exclusively on small uniform synthetic tables, real-world skew and hot-key contention stay hidden; mirror production cardinality distributions and tail key frequencies during evaluation.
- When comparing two systems without matching cache warm-up states, the warmed run appears artificially faster; separate cold-start and steady-state benchmarks and run identical warm-up passes before timing.
- Control hardware class, warm-versus-cold cache state, concurrency level, and input dataset identically across every system compared in a performance benchmark. Publishing asymmetric runs misleads engineers into adopting slower or costlier stacks.
- Discard initial JIT compilation, connection-pool setup, and cold cache iterations before recording steady-state benchmark latencies. Including one-time startup overhead inside tight loop averages distorts micro-benchmark conclusions.
- Publishing throughput numbers without specifying CPU model, memory cap, concurrency level, and software versions prevents readers from judging fairness or reproducing results; attach a complete environment header to every benchmark table.
- Reporting cold-start first-iteration timings alongside steady-state measurements distorts latency comparisons and exaggerates variance; separate cold-start benchmarks from warmed steady-state runs and record hardware and input parameters explicitly.
- Running latency microbenchmarks on thermally throttled laptops with open background apps produces wild run-to-run swings that mask real wins. Run controlled benchmarks on quiet pinned hardware with battery plugged in.
- Trimming slow tail samples as noise without documenting the filter rule conceals garbage-collection pauses and lock contention affecting real users. Always report raw p95 and p99 alongside medians.
- Extrapolating throughput rankings measured exclusively on high-core, large-RAM lab servers to constrained edge or single-core containers hides memory-pressure and contention cliffs. Benchmark across representative target deployment tiers spanning low, median, and peak shapes.
- Run performance benchmarks multiple repeated trials and report median plus interquartile spread or standard deviation alongside sample count. Single-run timings amplify noisy background CPU jitter into false regressions.
- Averaging initial cold-start iterations with steady-state measurements distorts performance comparisons and hides real regressions behind warmup noise. Discard explicit warmup runs and report median plus p95 separately.
- Comparing a newly tuned system against an untuned out-of-the-box baseline running mismatched hardware or compiler flags attributes configuration effort to architecture superiority. Tune every competing baseline fairly on identical hardware, publish exact run commands, and report variance across repeated trials.
- Recording benchmark timings from the very first un-warmed run without separating startup and steady-state phases conflates OS page-cache fills and JIT compilation with runtime performance. Execute explicit warmup iterations and report cold-start and steady-state percentiles separately.
- Measuring latency strictly after repeated warmup loops reports best-case resident-memory speeds while ignoring first-request TLS handshakes, disk reads, and JIT compilation spikes seen in production. Report cold-start and steady-state warm distributions separately with exact warmup counts disclosed.

- Hold model architecture, dataset, preprocessing, and minimum accuracy targets constant against a documented reference baseline when comparing throughput or latency; optimizing speed below target quality invalidates benchmark parity.
