# Skill Changelog

**Promotions since last compaction:** 0 / 5

Versioned history of structural upgrades and graduated rules in `car-audit`. Trigger a C.A.R. hygiene/compaction pass whenever promotions reach `5 / 5` or any file breaches its cap in `evolution/promotion-policy.md`.

- **v2.1 (2026-12-06):** Applied full self-audit (`C1–C5, A1–A3, R1`): collapsed unconditional Audit Mode files (`phases/*`, `catalogs/failure-taxonomy.md`) into 2 batch-loaded files (`modes/audit-pipeline.md` + `core/report-spec.md`) for 1-hop loading; fixed `S-` ID routing and added harness-aware Step 5 commit execution in `modes/retro-mode.md`; added `Type` and `Severity` to the single-sourced telemetry template; single-sourced 12-playbook routing in `SKILL.md` and graduation/budget policy in `evolution/promotion-policy.md`; moved Round N & Scoped Audit intake rules out of `apply-mode.md`; added `CR-` IDs, `Source Context` fingerprinting, and compaction counter; added Small-Subject 4–6 scenario fast-track, core-file line caps, and missing-file fallback; deleted write-only `evolution/signal-log.md`.
- **v2.0 (2026-12-06):** Re-architected from flat 6-file `references/` layout into modular folder-as-agents structure with 12 isolated playbooks and a self-improving retrospective loop.
- **v1.0 (2026-11-26):** Baseline 6-file C.A.R. audit skill (`SKILL.md`, `domain-playbooks.md`, `stress-tests.md`, `report-spec.md`, `apply-mode.md`, `example-audit.md`).
