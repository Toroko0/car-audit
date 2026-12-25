---
id: technology/data-and-science/scientific-computing-and-reproducibility
pillar: technology
subdomain: data-and-science
tags: [reproducibility, scientific-computing, environments, lineage, numerical-stability]
file_types: ["*.py", "*.ipynb", "*.r", "*.R", "*.jl", "requirements*.txt", "pyproject.toml", "environment.yml"]
---
# Domain Playbook: Scientific Computing and Reproducibility

*Covers: Environment lockfiles, immutable dataset checksums, numerical stability, deterministic execution, and end-to-end artifact lineage.*

## Map
- **Environment & Dependency Pinning**: Verify exact OS/container digest, compiler/CUDA version, and full transitive lockfile (not loose `>=` ranges).
- **Data Provenance & Immutability**: Trace raw data checksums (SHA-256), read-only raw mounts, and versioned transform DAGs (no manual spreadsheet edits).
- **Numerical & Algorithmic Stability**: Check floating-point precision (`float32` vs `float64`), conditioning, catastrophic cancellation, and solver convergence tolerances.
- **Execution Order & State Cleanliness**: Verify pipelines run cleanly top-to-bottom from scratch without hidden notebook cell order dependencies.
- **Artifact & Citation Lineage**: Link every published figure, table, and p-value directly to the exact script commit, seed, and data hash that produced it.

## Simulate
- **Clean-Room Rebuild Test**: Run full pipeline in a fresh container/venv from raw input checksum to final plots/tables; require 0 manual steps and exit code 0.
- **Determinism & Bitwise/Tolerance Check**: Execute pipeline twice with pinned seeds; verify non-GPU deterministic steps match bit-for-bit and CUDA/cuDNN atomic steps stay within documented tolerance (`< 1e-6`).
- **Numerical Precision Stress Test**: Compare `float32` vs `float64` (or perturbation by `1e-7`) on ill-conditioned matrices/ODEs; flag divergence > 1e-3 as numerical instability.
- **Notebook Hidden-State Audit**: Convert `.ipynb` to script and execute linearly (`jupyter nbconvert --execute` / `papermill`); flag any out-of-order variable or mutated global state.
- **Unit & Dimension Consistency Check**: Audit physical/statistical constants and coordinate conventions (radians vs degrees, SI vs imperial, 0- vs 1-indexed) at every module boundary.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
|---|---|---|
| Loose `requirements.txt` (`numpy>=1.20`) | Rebuild 6 months later fails or shifts behavior | Silent API/RNG/FFT change invalidates published results |
| Out-of-order Jupyter state | Notebook passes interactively but crashes on Restart & Run All | Unreproducible figures and phantom variables |
| Mutable raw data overwrite | Script filters/normalizes raw CSVs in-place | Impossible to re-run or audit original measurements |
| Unseeded GPU nondeterminism | Relying on default CUDA scatter/reduction kernels | Results fluctuate across runs even with Python `random.seed` set |
| Manual figure/table copy-paste | Typing p-values or editing SVG labels by hand | Discrepancy between manuscript numbers and actual code output |
| Silent solver non-convergence | Optimizer hits `max_iter` without raising exception | Downstream analysis treats unconverged garbage as optimum |

## Edge Cases
- **Hardware architecture / BLAS drift**: MKL vs OpenBLAS or ARM64 vs x86_64 alters floating-point summation order in sensitive iterative solvers.
- **External data URL rot**: Script downloads benchmark dataset from third-party endpoint that vanishes or silently updates in-place without hash check.
- **Locale/encoding CSV corruption**: European decimal comma vs dot or UTF-8 BOM alters parsed numeric columns silently.
- **Multiple hypothesis / p-hacking drift**: Iterating 40 exploratory variants in one script and reporting only the single `p < 0.05` branch without correction.

## Personas
- **Fresh-Machine Graduate Student**: Clones repo 2 years later on a clean Linux box with zero author help; fails on undocumented paths or missing system libs.
- **Numerical Analyst**: Hunts for `log(0)`, `exp(overflow)`, unscaled matrices, and ignored solver `success == False` flags.
- **Data Lineage Auditor**: Demands exact SHA-256 hash and script commit linking Figure 3 back to raw sensor files.
- **Hidden-State Notebook Breaker**: Runs Restart & Run All immediately to expose mutated globals and deleted setup cells.

## Line-Level & Implementation Checks
- **Pinned lockfile & seed propagation**: Check dependencies use exact `==` pins (or lockfiles) and all RNGs (`random`, `numpy.random.default_rng(seed)`, `torch.manual_seed(seed)`) are seeded from a single config constant.
- **Read-only raw data & atomic writes**: Verify scripts never overwrite files under `data/raw/`; outputs must write to `data/processed/` via temp file + `os.replace()`.
- **Solver convergence & NaN assertions**: Check `scipy.optimize` / ODE solver calls assert `res.success` (raising on non-convergence) and guard `log()` / division against zero or `NaN` propagation.
- **File handle & encoding discipline**: Confirm `open(..., encoding="utf-8")` and `with ... as f:` context managers are used consistently across CSV/HDF5/NetCDF I/O.

## Verification Commands
- `pytest -q` — runs numerical stability, conservation, and seed-determinism tests.
- `jupyter nbconvert --to notebook --execute --inplace *.ipynb` — verifies notebooks execute cleanly top-to-bottom on a fresh kernel.
- `sha256sum -c data/raw/checksums.sha256` — verifies raw dataset immutability and integrity.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Non-Deterministic GPU Kernels Breaking Reproducibility**: Fixing Python and NumPy seeds while leaving cuDNN autotuning and non-deterministic GPU atomic reductions enabled produces irreproducible training runs. Enable deterministic algorithm flags and disable cuDNN benchmark mode when exact reproducibility is required.
- **Scientific Notebooks With Out-of-Order Hidden Cell State**: Publishing analysis findings from interactive notebooks edited non-linearly hides mutated variables and deleted cells so results fail to reproduce when run top to bottom. Enforce clean-kernel restart-and-run-all verification and extract reusable logic into tested versioned modules.
- **Single Global RNG Seed Fails Across Parallel Workers**: Setting only a single global random seed does not guarantee reproducible outputs across multithreaded workers or asynchronous numeric kernels with variable scheduling order. Spawn independent per-worker seed sequences from a root seed and enable deterministic execution flags for audit runs.
- **Scientific Pipeline Omitting Random Seed and Lockfile Pins**: When a computational experiment runs without pinning PRNG seeds, package versions, and input dataset checksums, results cannot be reproduced across machines; record exact lockfiles, seeds, and data hashes per run.
- Cleaning or filtering raw experimental files in place destroys original observations needed to audit outlier exclusions or re-run updated preprocessing later. Keep raw datasets strictly immutable under versioned checksums and write derived outputs into separate timestamped directories.
- Committing analysis notebooks whose outputs were generated by jumping between cells conceals undefined variables and stale state. Execute a clean restart-and-run-all pass before archiving or publishing results.
- Require a clean restart-and-run-all execution check before committing computational notebooks or exporting publication figures. Out-of-order interactive cell edits leave hidden global variables in memory that break reproduction for other researchers.
- Running stochastic notebooks without recording package versions, random generator seeds, and exact hardware backend flags prevents collaborators from reproducing published numerical results. Capture locked dependency manifests and pin explicit PRNG seeds at every script entry point.
- Mount raw source datasets read-only and write every cleaned intermediate or derived output into separate versioned directories. Modifying raw files in place destroys audit provenance and prevents safe re-runs after bug fixes.
- Plot sample size, variance bars, or confidence intervals alongside every aggregated group mean in scientific charts and tables. Bare bar heights hide overlapping uncertainty and overstate weak differences.
- Commit exact pinned environment lockfiles alongside analysis code and container image digests before publishing research results. Floating version ranges silently upgrade numerical libraries and shift floating-point outputs months later.
- Parallel floating-point reductions sum elements in nondeterministic thread order, causing small rounding differences that break bit-exact regression checks across runs; use compensated summation or deterministic reduction trees with tolerance-based assertions.
- Running analysis pipelines against mutable file paths without recording input hashes prevents detecting silent upstream data edits. Store immutable raw snapshots paired with checksums in the run manifest.
- Archiving research notebooks without an exact pinned environment file lets silent library defaults change statistical results months later. Export a locked environment manifest alongside published outputs.
- Exporting a computational notebook executed out of top-to-bottom order preserves results produced by deleted or re-ordered cells that vanish on a clean run. Always verify reproducibility with a clean kernel restart and run-all execution in CI.
- Publishing computational notebooks after running cells out of order leaves hidden in-memory variable mutations that fail when re-executed top to bottom; run restart-and-run-all cleanly before committing results or exporting figures.
- Running parallel floating-point sums across varying thread counts introduces tiny non-associative rounding shifts that fail strict equality checks. Document thread settings and use tolerance-based assertions.
- Using exact float equality checks across ARM and x86 runners turns harmless rounding differences into spurious reproducibility failures. Assert numerical agreement using explicit relative and absolute tolerances.
- Cleaning or normalizing measurements directly back into the original raw data file destroys provenance and prevents re-running updated preprocessing pipelines without re-acquiring source data. Keep raw inputs read-only and emit transformed outputs into separate versioned directories.

- Set `CUBLAS_WORKSPACE_CONFIG` (`:4096:8` or `:16:8`) in the process environment before importing or initializing CUDA alongside `torch.use_deterministic_algorithms(True)`; enabling determinism alone throws runtime errors on cuBLAS operations.
- Subtracting nearly equal IEEE 754 binary64 values destroys leading significant bits and produces silent numerical garbage past 15 decimal digits; reformulate difference expressions algebraically or switch to arbitrary-precision decimals when relative error thresholds are crossed.
- Running data-ingestion scripts without pinning an explicit numeric locale causes decimal points and thousands separators to parse differently across regional operating systems, silently corrupting floating-point columns or raising type errors. Explicitly set POSIX locale formatting and explicit delimiter options in every file reader call.
- Computing differences or variance directly from large uncentered floating-point values cancels leading significant bits and amplifies rounding noise into wrong scientific outputs. Shift data by a baseline mean or use numerically stable single-pass algorithms.
- When an analysis pipeline caches preprocessed tables by filename alone without hashing upstream code and input versions, modifying a transformation script silently reuses obsolete intermediates. Key cache artifacts by content hash of both input data and transform code, or purge caches on version bumps.
- Parsing numerical CSV exports under the host operating system default locale silently swaps commas and periods or fails on non-US datasets. Always pass an explicit decimal separator, encoding, and schema assertion to every data loader.
- Multiplying thousands of small probabilities in 32-bit floating point silently underflows the product to exact zero, breaking likelihood comparisons. Accumulate sums in log space or promote critical reductions to 64-bit precision with finiteness checks.
