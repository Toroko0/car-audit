---
id: technology/data-and-science/ab-testing-and-experimentation
pillar: technology
subdomain: data-and-science
tags: [ab-testing, experimentation, statistics, causal-inference, metrics]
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

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- *No promoted rules yet.*
