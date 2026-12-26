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
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- Set `CUBLAS_WORKSPACE_CONFIG` (`:4096:8` or `:16:8`) in the process environment before importing or initializing CUDA alongside `torch.use_deterministic_algorithms(True)`; enabling determinism alone throws runtime errors on cuBLAS operations.
- Mount raw source datasets read-only and write every cleaned intermediate or derived output into separate versioned directories. Modifying raw files in place destroys audit provenance and prevents safe re-runs after bug fixes.
- Running data-ingestion scripts without pinning an explicit numeric locale causes decimal points and thousands separators to parse differently across regional operating systems, silently corrupting floating-point columns or raising type errors. Explicitly set POSIX locale formatting and explicit delimiter options in every file reader call.
- **Scientific Notebooks With Out-of-Order Hidden Cell State**: Publishing analysis findings from interactive notebooks edited non-linearly hides mutated variables and deleted cells so results fail to reproduce when run top to bottom. Enforce clean-kernel restart-and-run-all verification and extract reusable logic into tested versioned modules.
- Parallel floating-point reductions sum elements in nondeterministic thread order, causing small rounding differences that break bit-exact regression checks across runs; use compensated summation or deterministic reduction trees with tolerance-based assertions.
- Archiving research notebooks without an exact pinned environment file lets silent library defaults change statistical results months later. Export a locked environment manifest alongside published outputs.
- Running analysis pipelines against mutable file paths without recording input hashes prevents detecting silent upstream data edits. Store immutable raw snapshots paired with checksums in the run manifest.
- Cleaning or normalizing measurements directly back into the original raw data file destroys provenance and prevents re-running updated preprocessing pipelines without re-acquiring source data. Keep raw inputs read-only and emit transformed outputs into separate versioned directories.
- Plot sample size, variance bars, or confidence intervals alongside every aggregated group mean in scientific charts and tables. Bare bar heights hide overlapping uncertainty and overstate weak differences.
