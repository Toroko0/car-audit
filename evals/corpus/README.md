# Holdout Bug-Recall & Clean-Twin Corpus (`evals/corpus/holdout/`)

Strictly **holdout** evaluation diffs for `car-audit` v4.0.0. Never copy, quote, or reference snippets or `canary_tokens` from these cases inside `skill/`, `cli/lib/`, or `README.md` (`node evals/check-leakage.mjs` enforces 0 holdout contamination).

Each case directory contains:
- `diff.patch` — realistic unified diff with planted critical/high defect(s)
- `clean_twin.patch` — paired clean production-grade diff (0 critical/high defects) to measure `FP/100 LOC` and `AbstainRate_clean`
- `gold_findings.json` — canonical ground-truth `{ file, line, bug_class, severity, rule_hints, description }`
- `meta.json` — language, LOC counts, severity counts, and `canary_tokens`
- `repro_test.mjs` — executable check verifying defect presence in `diff.patch` and absence (+ safeguard presence) in `clean_twin.patch`

Coverage: **14 diffs** (14 paired clean twins = 28 patches) across TypeScript, Python, SQL, GitHub Actions YAML, Terraform, and Kotlin.
