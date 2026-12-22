---
id: technology/data-and-science/ab-testing-and-experimentation
pillar: technology
subdomain: data-and-science
tags: [ab-testing, experimentation, statistics, causal-inference, metrics]
file_types: ["*.py", "*.r", "*.R", "*.sql", "*.ipynb"]
---
# Domain Playbook: A/B Testing and Experimentation

*Covers: Hypothesis specs, power/MDE sample sizing, randomization units, SRM checks, peeking guards, and guardrail metrics.*

## Map
- **Hypothesis & Decision Rule**: Verify primary OEC metric, guardrail metrics, minimum practical effect (MDE), and pre-committed ship/kill rule.
- **Randomization & Exposure Unit**: Map user/session/cluster assignment unit vs analysis metric unit; check SUTVA / network interference risk.
- **Trigger & Dilution Scope**: Confirm logging fires only at the exact eligibility point (not site-wide) to prevent denominator dilution.
- **Sequential & Multiple Testing Plan**: Identify fixed-horizon vs sequential testing (mSPRT/alpha-spending) and family-wise / FDR correction for > 1 primary metric.
- **Pipeline & Telemetry Integrity**: Trace exposure event joins, bot/internal traffic filtering, and invariant checks.

## Simulate
- **Sample Size & Duration Math**: Compute `n_per_arm = 16 * sigma^2 / delta^2` (alpha=0.05, power=0.80); verify runtime spans >= 1-2 full weekly cycles (>= 7-14 days) to cover weekday/weekend effects.
- **Sample Ratio Mismatch (SRM) Test**: Run chi-square goodness-of-fit on observed vs expected split (e.g., 50/50); flag `p < 0.001` as immediate instrumentation/bot/redirect bug—invalidate results.
- **Cluster-Robust Variance Check**: When randomizing by user (`N=1,000`) but measuring pageviews (`M=20,000`), verify delta-method / cluster-adjusted SE instead of naive pageview binomial SE.
- **Peeking Inflation Audit**: If team checks p-values daily for 14 days using fixed-horizon `p < 0.05`, actual false-positive rate inflates from 5% to ~20-25% unless sequential boundaries are enforced.
- **A/A & Carryover Sanity**: Verify prior A/A test pass rate and check user overlap / cookie churn from preceding experiments.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
|---|---|---|
| Optional stopping ("peeking") | Ship as soon as daily dashboard crosses `p < 0.05` | 20%+ false positive rate; gains vanish post-launch |
| Ignoring SRM alert | 50/50 split lands at 51.2/48.8 (`p < 1e-6`) and team still ships | Redirect/crash/latency bias creates fake lift in surviving arm |
| Unit-of-analysis mismatch | Randomize by user, compute t-test per order/click | Severely underestimated SE produces spurious significance |
| Over-diluted trigger | Trigger exposure logged on homepage for checkout change | True 5% checkout lift diluted to 0.2%, failing underpowered test |
| Missing guardrail metrics | Ship +3% click lift while p99 latency +400ms or refunds +2% | Local metric gaming harms long-term retention and revenue |
| Novelty / primacy blindness | Stop 3-day test after initial curiosity spike | Novelty decays to zero or negative by week 3 |

## Edge Cases
- **Two-sided marketplace / social interference**: Treating 50% of drivers or sellers steals supply from control, violating independence (needs cluster or switchback design).
- **Metric ratio vs zero-denominator**: Average revenue per active session breaks or biases when treatment alters active session count.
- **Heavy-tailed revenue outliers**: One B2B whale order flips mean revenue by +15%; verify Winsorization/CUPED variance reduction policy before launch.
- **Cross-device / logged-out transition**: Anonymous ID changes on signup mid-experiment, splitting one user across both arms.

## Personas
- **Impatient Peeker**: Checks dashboard every morning and stops the experiment the moment `p = 0.048`.
- **SRM Sleuth**: Refuses to read lift numbers until chi-square split ratio passes `p >= 0.001`.
- **Unit-Mismatch Analyst**: Feeds raw event rows into a naive proportions test instead of aggregating to the randomization unit.
- **Network-Spillover Skeptic**: Tests whether treatment wins solely by cannibalizing shared inventory from control.

## Line-Level & Implementation Checks
- **Deterministic assignment hashing**: Verify bucketing uses a salted cryptographic/Murmur hash (`hash(experiment_salt + entity_id) % 10000`) rather than `random.random()` or `user_id % 2` (which correlates across experiments).
- **Randomization-unit aggregation**: Check SQL/Python analysis queries aggregate metrics to `GROUP BY randomization_unit, variant` before computing t-tests/CIs, never passing raw click/order rows directly into `ttest_ind`.
- **Zero-denominator & null guards**: Verify ratio metrics wrap denominators with `NULLIF(denom, 0)` in SQL or explicit `denom > 0` masks in NumPy/Pandas.
- **SRM gate before lift calculation**: Confirm analysis scripts run `chisquare(observed, expected)` and abort or flag `p < 0.001` before printing treatment lift.

## Verification Commands
- `pytest -q tests/experiments/` — runs bucketing determinism, SRM, and cluster-SE unit tests.
- `sqlfluff lint models/experiments/` — validates SQL aggregation and `NULLIF` hygiene.
- `ruff check .` — checks Python experiment analysis scripts for lint/type issues.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- *No promoted rules yet.*
- **Unfiltered Bot Traffic Dilutes A/B Experiment Conversion Rates**: Including automated crawlers, uptime monitors, and headless scrapers in A/B experiment denominators dilutes true user conversion rates and triggers false SRM alerts. Filter known bot user-agents and require a human-interaction or JS-beacon signal before bucketing.
- **Reusing Experiment Salt Causes Carryover Bias Between Sequential Tests**: Hashing users into A/B buckets with the same static `experiment_salt` across sequential tests assigns the exact same users to treatment every time, compounding carryover bias. Generate a fresh unique `experiment_id` salt per experiment.
- **Randomizing by Pageview Instead of User Violates Independence**: Bucketing an A/B test at the `pageview_id` or `session_id` level while computing standard errors per event violates independence and underestimates variance, inflating false positives. Bucket by `user_id` (or cluster-robust standard errors) for user-facing changes.
- **CUPED Covariate Leakage from Post-Exposure Metrics**: Using metrics recorded after randomization as the CUPED variance-reduction covariate leaks treatment effects into the adjustment term and biases estimated lift. Restrict covariates strictly to pre-experiment observations captured before assignment.
- **Prohibit Uncorrected Early Stopping in Split Experiments**: Commit to a fixed sample size or use always-valid sequential testing bounds before launching an experiment rather than stopping as soon as a daily p-value crosses 0.05, because repeated peeking inflates the false-positive rate well above the nominal alpha.
- **Gate Experiment Analysis on Sample Ratio Mismatch Checks**: Run an automated chi-square Sample Ratio Mismatch check against the expected traffic allocation before interpreting any experiment metric, because asymmetric telemetry loss or redirect drops invalidate treatment-versus-control comparisons.
- **Client-Side A/B Experiment Flicker Biases User Behavior**: Applying client-side A/B DOM mutations asynchronously after initial page paint causes users to briefly see the control layout flash before flipping to the variant (FOOC), biasing bounce and click rates. Use server-side / edge bucketing or a bounded anti-flicker hide snippet.
- **Multi-Variant A/B Test Without Multiple-Comparison Correction**: Testing 10+ metrics or 4+ variants at `p < 0.05` without Bonferroni or Benjamini-Hochberg FDR correction guarantees false-positive winners by chance alone. Apply FDR correction or designate a single primary decision metric.
- **Short A/B Test Captures Novelty Effect Instead of Steady-State Lift**: Concluding a major UI redesign A/B test after 2-3 days measures temporary curiosity clicks (novelty effect) rather than long-term behavior. Run UI experiments for at least 1-2 full weekly cycles and segment new vs returning users.
- **A/B Test Early Stopping on Daily P-Value Peeking Inflates False Positives**: Checking fixed-horizon A/B test p-values daily and stopping as soon as `p < 0.05` inflates the false-positive rate well above 5%. Pre-commit to a fixed sample size or use sequential testing (e.g., alpha spending / mSPRT) for continuous monitoring.
- **A/B Experiment Peeking Without Sequential Correction**: Stopping an online experiment early the first day a fixed-horizon p-value dips below five percent inflates false-positive rates well above the nominal alpha target. Pre-commit sample sizes and minimum run durations or switch to always-valid sequential testing methods with explicit stopping rules.
- When evaluating A/B test variant metrics, ignoring sample ratio mismatches masks underlying assignment pipeline bugs or differential user drop-off; validate observed versus expected sample counts with chi-square tests before calculating treatment effect sizes.
- Evaluating twenty secondary metrics in an A/B test at p < 0.05 without multiple-comparison correction guarantees spurious false-positive winners. Pre-register one primary decision metric and apply Benjamini-Hochberg FDR correction to secondary metrics.
- Interpreting A/B test lift when observed variant traffic splits diverge significantly from the configured allocation indicates broken randomization, redirect loss, or bot skew. Run a chi-square Sample Ratio Mismatch check before trusting any experiment metric.
- Aggregating conversion rates across unequal traffic segments without stratification can reverse the apparent winning variant due to Simpson's paradox. Compute stratified or segment-weighted treatment effects before declaring experiment lift.
- When an experiment dashboard is checked daily and stopped as soon as p falls below 0.05 without alpha spending or sequential testing, false-positive rates multiply; pre-register sample size or use sequential boundaries.
- Reading conversion lift from an experiment whose observed traffic split deviates significantly from the configured allocation hides logging drops, caching bugs, or bot contamination. Run an automated chi-square sample ratio mismatch check daily and halt decision-making whenever mismatch triggers.
- Partitioning a massive dataset on a distributed processing framework (like Spark) using a low-cardinality column (e.g., a boolean is_active flag) forces all active records onto a single worker node. Fix: Partition by high-cardinality keys like date or apply salt to distribute the skewed data evenly.
- Running a historical data backfill script using standard INSERT instead of INSERT OVERWRITE or MERGE causes aggregated metrics to double-count the backfilled days. Fix: Ensure all ETL and backfill pipelines are fully idempotent by overwriting specific date partitions.
- Adding or renaming an Enum value in an upstream transactional database breaks downstream strictly-typed Parquet data pipelines. Fix: Use string types for categorical variables in data lake layers or enforce schema evolution validation at the ingestion boundary.
- Stopping classical fixed-horizon experiments as soon as dashboards flash statistical significance multiplies false-positive wins. Pre-register sample size and runtime or switch to sequential testing methods.
- Counting headless crawlers and uptime monitors inside experiment session totals injects noise that masks genuine user behavior shifts. Exclude verified bot user agents consistently before computing variant metrics.
- Including visitors who never reached the changed component inside experiment denominators dilutes statistical power and obscures real effects. Trigger assignment logging strictly at exposure time.
- Checking p-values daily and stopping an experiment the moment significance crosses 0.05 dramatically inflates false-positive ship decisions because random walks cross thresholds repeatedly. Pre-commit to a fixed sample size horizon before launch or apply sequential alpha-spending testing methods.
- Run a chi-square sample ratio mismatch check comparing expected versus actual variant counts before interpreting any experiment metric. A statistically significant split imbalance signals logging bugs, redirect drops, or bot skew that invalidate conversion results.
- Calling early-week wins on prominent UI changes overlooks curiosity spikes that fade once returning users habituate. Track new versus returning user cohorts separately over at least two full weekly cycles.
- Changing a primary KPI query or event filter mid-experiment mixes incompatible numerator definitions across early and late cohorts. Freeze metric definitions before launch or restart the analysis window with a versioned metric tag.
- Optimizing a local micro-conversion such as promo clicks without monitoring total net revenue misses shifts that merely divert existing buyers to lower-margin offers. Pair every primary metric with a downstream guardrail.
- Pair every primary conversion goal in an online experiment with mandatory guardrail metrics covering error rates, page latency, and unsubscribe or refund spikes. Optimizing conversion alone can ship changes that degrade long-term reliability.
- Tracking twenty secondary metrics per experiment without family-wise or false-discovery correction guarantees spurious significant hits by pure chance; pre-register one primary decision metric and apply Bonferroni or Benjamini-Hochberg adjustments to secondary reads.
- Evaluating dozens of secondary experiment metrics at alpha 0.05 without multiple-comparison correction guarantees spurious statistically significant wins. Designate one primary decision metric or apply family-wise error or false-discovery-rate correction such as Benjamini-Hochberg.
- Declaring a winning UI variant within the first few days captures short-term curiosity clicks that fade once returning users habituate; run experiments across at least two full weekly cycles and segment new versus returning cohorts.
- Ignoring a statistically significant gap between expected 50-50 traffic splits and observed enrolled counts conceals broken randomization, bot skew, or client-crash dropouts that bias conversion winners. Run an automated chi-square sample-ratio-mismatch check before reading any treatment metric.
- Interpreting p-values before running a chi-square sample ratio mismatch check lets logging drops or redirect bugs masquerade as product lift. Gate every experiment readout on a passing SRM test.
- Evaluating treatment lift without first checking expected versus observed variant traffic counts lets broken bucketing or asymmetric logging bias conclusions; gate every experiment readout on a sample ratio mismatch chi-square test before trusting p-values.
- Randomize split experiments deterministically on persistent account or device IDs rather than ephemeral session tokens so returning users never flip variants mid-test. Variant flipping contaminates treatment effects and breaks user trust.
- Reading conversion lift from an experiment whose observed traffic split deviates materially from the configured allocation ratio masks broken bucketing or asymmetric bot filtering. Run a chi-square sample ratio mismatch check automatically and block lift reporting when triggered.
- Launching concurrent experiments modifying the same critical funnel page without mutual exclusion layers lets interaction effects cancel or exaggerate measured gains. Assign mutually exclusive namespaces for overlapping surfaces.
- In online split experiments, stopping early when an unadjusted p-value crosses the threshold inflates the family-wise false positive rate well above nominal alpha. Pre-commit to a fixed sample size or use sequential testing boundaries such as alpha-spending functions.

