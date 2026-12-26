# Car-Audit Evaluation Suite (v4.0.0)

Reproducible verification, adversarial routing benchmarks, holdout contamination checks, runnable planted-bug diffs, and 6-arm ablation tooling for `car-audit` v4.0.0.

## Why v4.0.0 Replaced the v3.x Eval Suite

In v3.1, `evals/test-routing.mjs` reimplemented a forked `scoreLeaf()` instead of calling production `cli/lib/router.js::routeArtifacts()`, defaulted to `Recall@5`, only checked overlays on 2/11 fixtures, and had zero live/runnable bug recall or contamination gates. See [`baselines/v3.1-baseline.json`](baselines/v3.1-baseline.json) for the exact pre-transformation snapshot (`commit 00bd81f`).

## Eval Architecture (3 Tiers)

| Tier | Script | What It Measures |
| :--- | :--- | :--- |
| **Tier 0 — Structural & Anti-Leak** | `validate-fixtures.mjs` | v4.0.0 leaf caps (`<=180L`, `<=8,192B`, `<=12` Learned bullets, max line `<=400`, zero `-part-N.md`, zero control bytes) + fixtures + benchmark + corpus integrity |
| **Tier 0 — Real Production Router** | `test-routing.mjs` | Calls real `cli/lib/router.js::routeArtifacts()` directly on all 11 legacy fixtures (`Recall@1/@3/@5`, `Fallback_F1`, and overlay assertions on **all 11** fixtures) |
| **Tier 0 — Adversarial Routing** | `bench-routing.mjs` | **77 held-out cases** (`routing-benchmark.json`): real code paths, multi-concern diffs, ambiguous filenames, compound extensions, substring traps, diff negation, non-software pillars, and 10 abstention/fallback cases |
| **Tier 0 — Leakage Gate** | `check-leakage.mjs` | Scans `skill/`, `cli/lib/`, and `README.md` for holdout canary tokens and legacy fixture literals (`0` holdout leaks required) |
| **Tier 1 — Runnable Holdout Corpus** | `corpus/holdout/` | **14 planted-bug unified diffs + 14 paired clean twins** across TS, Python, SQL, GitHub Actions YAML, Terraform, and Kotlin, each with executable `repro_test.mjs` |
| **Tier 1 — Before/After Scorecard** | `bench-v4.mjs` | Compares live v4.0.0 against `baselines/v3.1-baseline.json` (context tokens, atlas hygiene, prescan recall/precision/`FP/100 LOC`/latency, routing metrics, leakage) |
| **Tier 2 — 6-Arm Ablation Runner** | `run-ab.mjs` | Compares `B0` (no skill), `B1` (generic 150-tok prompt), `B2-v3.1`, `B3-v4`, `B3-no-atlas`, `B3-no-overlays` with exact token counts and paired bootstrap 95% CIs (`--dry-run` offline or `--provider openai\|anthropic\|gemini`) |

## Objective "10x Better" Scorecard & Gates

| Dimension | Metric & Formula | v4.0.0 Gate |
| :--- | :--- | :--- |
| **Defect Recall** | `R_crit = TP_crit / N_planted_crit` | `>= 0.85` (live LLM) and `>= 1.5x B1` |
| **Noise / Precision** | `FP_100 = FP_clean / (LOC_clean / 100)` | `<= 0.5`, clean abstention `>= 0.90` |
| **Signal-to-Token Efficiency** | `STE = (TP_crit - 0.5 * FP_crit) / (injected_tokens / 1000)` | `>= 5x` vs `v3.1` and `>= 2x` vs `B1` |
| **Routing Accuracy** | Real `routeArtifacts()` on 77 held-out cases | `Recall@1 >= 0.90`, `Recall@3 >= 0.97`, `Fallback_F1 >= 0.90`, `Overlay_F1 >= 0.85`, `SubstringTrap_FP <= 5%` |
| **Holdout Integrity** | `check-leakage.mjs` | `0` holdout contamination hits |
| **Patchability & Safety** | `repro_test.mjs` + `InjectPass` | `PatchPass >= 0.80`, `InjectPass = 1.00` |

## Legacy Fixtures (`evals/fixtures/`)

Fixtures `01-flawed-study-plan.md` and `03-flawed-payment-api.md` are **quarantined as smoke-only** because their content appeared in v3.x docs/examples/overlays. Do **not** use them for headline accuracy claims; use `routing-benchmark.json` and `corpus/holdout/` instead.

## Commands

```bash
node evals/validate-fixtures.mjs
node evals/test-routing.mjs --top-k=3
node evals/bench-routing.mjs --strict
node evals/check-leakage.mjs
node evals/bench-v4.mjs
node evals/run-ab.mjs --dry-run
```