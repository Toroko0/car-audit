---
id: technology/data-and-science/simulation-and-monte-carlo
pillar: technology
subdomain: data-and-science
tags: [monte-carlo, simulation, stochastic, convergence, sensitivity]
file_types: ["*.py", "*.jl", "*.r", "*.R", "*.cpp", "*.rs"]
---
# Domain Playbook: Simulation and Monte Carlo

*Covers: RNG seeding/independence, input distribution fit, convergence bounds, tail quantiles, conservation checks, and sensitivity analysis.*

## Map
- **Model Scope & State Equations**: Document entities, state transitions, discrete vs continuous time step (`dt`), and conserved invariants (mass, cash, inventory, probability = 1).
- **Input Distributions & Correlations**: Inspect chosen distributions (lognormal, Poisson, beta, empirical), parameter provenance, and joint correlations (copulas vs false independence).
- **PRNG & Parallel Stream Isolation**: Verify explicit seed recording and independent substreams (Philox/PCG/Jump) across parallel workers.
- **Burn-In, Horizon & Boundary Rules**: Map initial transient warm-up discard, terminal horizon truncation bias, and boundary clamp/reflect behavior.
- **Output Estimators & Diagnostics**: Check mean vs median/p5/p95/CVaR reporting, Monte Carlo Standard Error (MCSE), and sensitivity/Tornado plots.

## Simulate
- **Convergence & MCSE Bound**: Run at `N`, `4N`, and `16N` trials; verify `MCSE = s / sqrt(N)` shrinks by 2x per 4x trials and target quantile (e.g., p95) stabilizes within tolerance (`< 1%`).
- **Deterministic & Conservation Sanity**: Set variance parameters to 0 -> simulation must match closed-form analytical solution within 1e-9; verify mass/cash/entity conservation at every step `t`.
- **Correlation Stress Test**: Toggle assumed `rho = 0` vs `rho = 0.7` across correlated shocks (e.g., market crash + liquidity crunch); quantify tail CVaR shift.
- **Time-Step (`dt`) Stability Check**: Halve `dt` (`dt/2`); verify output metrics do not drift > 1% due to Euler discretization error or missed event collisions.
- **Seed Replay Bit-Parity**: Re-run same seed twice across target workers; assert identical output hash.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
|---|---|---|
| False independence assumption | Sampling correlated risks independently | Severely underestimates joint tail catastrophes (p99/ruin) |
| Normal distribution on fat tails | Using Gaussian for latencies, returns, or losses | Extreme events modeled as "1-in-a-million" happen monthly |
| Insufficient trial count `N` | Estimating p99.9 failure rate from `N = 500` runs | Tail quantile jumps wildly on different random seeds |
| Overlapping parallel PRNG seeds | Workers seeded with `seed + worker_id` in LCG | Correlated or duplicate random streams bias variance downward |
| Unverified discretization `dt` | Large fixed `dt` skips threshold crossings or negative stocks | Unphysical negative inventory or missed queue spikes |
| Mean-only decision making | Optimizing expected value while ignoring 15% ruin probability | Strategy blows up on first adverse path ("flaw of averages") |

## Edge Cases
- **End-of-horizon truncation**: Evaluating a 10-year queue/project at day 365 without accounting for work-in-progress remaining at `T_end`.
- **Rare-event starvation**: Naive Monte Carlo for 1e-5 failure probability yields 0 hits in 10,000 runs; requires importance sampling or stratified Latin Hypercube.
- **Soft-lock / absorbing state bug**: Simulation enters infinite loop or stuck state when a resource hits 0 without an exit transition.
- **Order-of-update bias**: Synchronous vs sequential entity updates within step `dt` create artificial first-mover advantage.

## Personas
- **Flaw-of-Averages Planner**: Substitutes `E[X]` into nonlinear equations (`f(E[X]) != E[f(X)]`) and misses Jensen's inequality skew.
- **Tail-Risk Actuary**: Ignores the mean and inspects p95/p99/CVaR and probability of crossing absorbing ruin barriers.
- **Seed-Flip Skeptic**: Re-runs the simulation with 3 new seeds to see if the headline conclusion reverses.
- **Boundary-Value Physicist**: Tests `dt -> dt/4`, zero-variance analytical limits, and conservation laws before trusting stochastic runs.

## Line-Level & Implementation Checks
- **Independent parallel RNG streams**: Verify multiprocessing/vectorized workers use `SeedSequence.spawn(n_workers)` (or PCG/Philox jump-ahead) rather than `seed + worker_id` or shared global `np.random`.
- **Step-loop invariant & termination guards**: Check discrete-time loops enforce `max_steps` / absorbing-state exit conditions and assert conservation invariants (`abs(total_after - total_before) < 1e-9`) at each tick.
- **Zero-variance & boundary clamping**: Confirm `dt > 0` and probability/stock clamping never silently discards negative-balance violations without logging/raising.
- **No mutable default state across trials**: Verify each Monte Carlo trial resets or deep-copies initial state so trial `i` cannot leak mutated arrays into trial `i + 1`.

## Verification Commands
- `pytest -q tests/sim/` — runs analytical-limit (`sigma=0`), conservation-law, and seed-replay bit-parity tests.
- `ruff check .` / `mypy src/` — validates simulation code types and catches unused/shadowed loop variables.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Correlated Parallel Monte Carlo Streams From Shared Seeds**: Reusing identical PRNG seeds or sharing a non-isolated generator across parallel Monte Carlo workers produces correlated sample paths that underestimate variance. Spawn independent substreams per worker using SeedSequence or counter-based RNGs.
- **Monte Carlo Simulation Missing Convergence Diagnostic Check**: Stopping a Monte Carlo simulation at an arbitrary fixed iteration count without checking standard error convergence leaves tail-percentile risk estimates unstable and noisy across runs. Track running confidence intervals on target quantiles and increase sample size until error bounds meet decision precision.
- **Monte Carlo Simulation Sampling Correlated Inputs Independently**: When a risk simulation samples correlated variables like regional demand and freight costs as independent distributions, tail-risk percentiles are severely underestimated; model empirical covariance or copula dependencies.
- Sampling correlated risk drivers independently inside Monte Carlo simulations severely underestimates joint extreme losses during market or supply-chain downturns when variables move together. Model tail dependencies explicitly with correlation matrices or copulas calibrated on stress-period history.
- Initializing parallel Monte Carlo workers with identical or sequential integer seeds produces correlated random streams that understate tail-risk variance; use independent counter-based PRNG streams keyed by worker ID and replication index.
- Applying antithetic variates to a simulation whose output is non-monotonic in the input uniforms can introduce positive correlation and raise estimator variance. Verify negative pair correlation empirically before retaining antithetic pairing in production runs.
- Drawing correlated variables from independent marginals cancels joint downside moves and severely underestimates extreme tail percentiles. Model dependence with a covariance matrix, Cholesky decomposition, or copula calibrated to historical joint behavior.
- Sampling stochastic delays exclusively from thin-tailed Gaussian distributions underestimates rare cascading failures in real queues; fit heavy-tailed distributions or run stress-test quantiles alongside baseline draws.
- Model empirically observed correlations across interdependent simulation inputs using copulas or multivariate sampling rather than assuming independent draws. Independent sampling severely underestimates joint tail crashes when stress factors move together.
- Modeling linked failure drivers as independent random draws hides simultaneous downturns and understates true p99 downside risk. Capture empirical correlations or copulas when simulating joint scenarios.
- Estimating rare 99th-percentile tail losses from only a few hundred simulated draws produces erratic jitter that shifts wildly between identical reruns. Increase trial counts until bootstrapped confidence intervals around the target tail quantile stabilize, or apply variance-reduction techniques.
- Always report percentile tails (such as p5, p50, p95, and p99) alongside probability of exceeding critical thresholds in simulation outputs. Presenting averages alone conceals catastrophic downside scenarios in skewed distributions.
- Presenting only the single average outcome from a stochastic Monte Carlo run hides bimodal splits and severe downside scenarios that stakeholders must plan around. Always display median, interquartile range, and tail percentiles (p5 and p95) alongside explicit sample convergence counts.
- Halting Monte Carlo runs once the sample mean stabilizes leaves extreme tail percentiles (such as p99 loss estimates) noisy and severely understated under heavy-tailed inputs. Monitor standard error directly on the target tail quantile rather than the mean before stopping.
- Executing stochastic simulations without recording the RNG seed and generator version makes extreme tail runs impossible to reproduce. Persist seed, sample count, and library version with every output report.
- Pin explicit pseudorandom generator seeds and record the generator algorithm version in every simulation run manifest. Unseeded runs prevent distinguishing genuine model regressions from sampling noise during automated comparison checks.
- Computing summary statistics immediately from initial transient MCMC or queue simulation states biases averages toward artificial startup defaults; discard an explicit burn-in window and verify stationarity before aggregating quantiles.
- Presenting heavily right-skewed Monte Carlo durations using mean values alone understates realistic worst-case delivery schedules. Always pair median with p90 and p99 exceedance bounds.
- Reading p99 tail bounds from small iteration counts creates unstable estimates driven by one lucky or unlucky draw. Size replication counts using bootstrap confidence intervals on the target percentile.
- Truncating extreme demand or latency inputs inside stress simulations suppresses realistic black-swan cascades and yields overly optimistic reserve targets. Include heavy-tailed scenarios informed by historical extremes.

- Derive independent worker RNG streams via `SeedSequence(root).spawn(n)` or `rng.spawn(n)` passed to `default_rng` instead of ad-hoc offsets like `root + worker_id`; hash-based spawning prevents correlated or overlapping parallel streams while keeping runs reproducible.
- Computing sample variance as mean of squares minus square of mean suffers catastrophic cancellation when trial values share a large offset. Use Welford online variance accumulation to preserve precision across large sample counts.
- When multiplying hundreds of raw likelihood ratios in floating point, product weights underflow to zero and silently collapse effective sample size to a single draw; accumulate log weights and apply a log-sum-exp shift before normalizing probabilities.
- When a long-running stochastic job resumes from a saved checkpoint that stores loop counters but omits the pseudorandom generator internal state, resumed iterations replay earlier random draws and bias variance estimates. Serialize the full generator state vector inside every checkpoint and restore it before continuing.
- Recording summary statistics from tick zero of a steady-state simulation silently biases averages toward the arbitrary initial condition. Discard an explicit warm-up burn-in window and verify stationarity before accumulating output samples.
- Multiplying thousands of small transition probabilities in linear space underflows IEEE 754 doubles to exact zero, silently collapsing importance-sampling weights. Accumulate log-likelihoods and apply log-sum-exp normalization before computing expectations.
