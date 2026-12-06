# Skill Evolution Changelog

Promotions since last compaction: 0 / 5

## v3.0.0 (2026-12-06) — Universal Life & Systems Atlas

- **7-Pillar Universal Atlas:** Replaced the 11 flat playbooks with a hierarchical 7-pillar, 30-subdomain, 43-router (`_index.md`), 223-leaf-playbook atlas (`technology`, `business-and-finance`, `operations-and-logistics`, `knowledge-and-communication`, `creative-and-media`, `health-and-lifestyle`, `physical-world`) plus `playbooks/_first-principles-fallback.md`.
- **Deep-Dive Leaf & Router Standards:** Standardized YAML frontmatter (`id`, `pillar`, `subdomain`, `tags`), 6 mandatory H2 sections (`Map`, `Simulate`, `Typical Failures`, `Edge Cases`, `Personas`, `Learned Edge Cases`), `<= 180` lines per leaf, `<= 60` lines per `_index.md`, and updated core caps (`SKILL.md <= 95`).
- **Machine Index & Zero-Dependency CLI v3.0:** Added deterministic `skill/tree.json` and root `llms.txt` generation (`car-audit index` / `index --check`), `search`, `tree`, `status`, recursive `lint` (orphan `_index.md` check, URL allowlist, secret scanner), and selective `--pillars` installs/updates.
- **GitHub-Direct Contribution Loop:** Added `"contribute"` invitation in `core/report-spec.md`, Topic-Gap scaffolding (`S-A`), Mandatory Privacy & Secret Scrubbing Gate, and 3 Remote GitHub Submission Channels in `modes/retro-mode.md`.
- **Evals, CI & Atlas Explorer:** Expanded cross-pillar fixtures (`01`–`07`) with `evals/validate-fixtures.mjs`, upgraded CI PR summary checks, and added the self-contained `docs/index.html` Atlas Explorer.

## Prior Releases

- **v2.x:** Established the 6-step CAR Audit pipeline (`audit-pipeline.md`, `apply-mode.md`, `retro-mode.md`), 11 flat domain playbooks + fallback, `promotion-policy.md`, and zero-dependency `car-audit` CLI (`init`, `update`, `lint`, `status`).