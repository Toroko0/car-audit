---
id: technology/data-and-science/scientific-computing-and-reproducibility
pillar: technology
subdomain: data-and-science
tags: [reproducibility, scientific-computing, environments, lineage, numerical-stability]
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

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- *No promoted rules yet.*
