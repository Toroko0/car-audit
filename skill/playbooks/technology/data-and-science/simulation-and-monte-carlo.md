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
- *No promoted rules yet.*
- **Correlated Parallel Monte Carlo Streams From Shared Seeds**: Reusing identical PRNG seeds or sharing a non-isolated generator across parallel Monte Carlo workers produces correlated sample paths that underestimate variance. Spawn independent substreams per worker using SeedSequence or counter-based RNGs.
- **Monte Carlo Simulation Missing Convergence Diagnostic Check**: Stopping a Monte Carlo simulation at an arbitrary fixed iteration count without checking standard error convergence leaves tail-percentile risk estimates unstable and noisy across runs. Track running confidence intervals on target quantiles and increase sample size until error bounds meet decision precision.
- **Monte Carlo Simulation Sampling Correlated Inputs Independently**: When a risk simulation samples correlated variables like regional demand and freight costs as independent distributions, tail-risk percentiles are severely underestimated; model empirical covariance or copula dependencies.
- Sampling correlated risk drivers independently inside Monte Carlo simulations severely underestimates joint extreme losses during market or supply-chain downturns when variables move together. Model tail dependencies explicitly with correlation matrices or copulas calibrated on stress-period history.

