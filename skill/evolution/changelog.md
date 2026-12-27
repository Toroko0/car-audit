# Skill Evolution Changelog

Promotions since last compaction: 0 / 5

## v4.0.0 (2026-12-26) — Two-Tier Atlas Consolidation, Anti-Slop Purge & Platform Split

- **Zero Overflow Shards & Canonical Caps:** Consolidated and deleted all `40` `-part-N.md` overflow shards (`280` → `241` focused leaves across `7` pillars, `30` subdomains, `43` routers). Every leaf now enforces `<= 180` lines, `<= 8,192` bytes (`max = 8,188 B`, `med = 8,115 B`), `<= 12` `## Learned Edge Cases` bullets (`1,814` curated core bullets), and max single line `<= 400` chars (`max = 391`).
- **Searchable Long-Tail Catalog (`skill/rules-catalog.json`):** Preserved `5,750` unique, non-slop, non-duplicate overflow rules (`7,564` total unique rules retained with core bullets) in compact `skill/rules-catalog.json` (`681 KB` gzip) for token-budgeted rule retrieval compiled into `skill/rules.json`.
- **Slop Purge, Dedup & Byte-Corruption Repair:** Permanently removed `76` Mad-Libs/placeholder rules (including `57` verbatim `Improper handling of <slug>...` and `2` `Using X without proper initialization...` slop rules), collapsed `967` duplicate/near-duplicate rules (`962` within-leaf `TF-IDF cos >= 0.45`, `5` cross-leaf `cos >= 0.68`), repaired `8` literal ASCII `\x07` (BEL) corrupted lines, fixed `120` double-prefixed bullets, and moved `276` stranded cap comments to the top of `## Learned Edge Cases`.
- **Platform Split & Domain-Leak Relocation:** Added focused `ios-uikit-swiftui.md` leaf (registered in `software/mobile/_index.md`), narrowed `native-and-cross-platform.md` to cross-platform (`RN`/`Flutter`/`KMP`), relocated `233` leaked rules (Compose, iOS, Media3, Views, Gradle/R8, Security, Room ANR, DNS TTL), and added `*.py`/`*.ts` `file_types` across `technology/ai-and-prompts/*`.
- **Candidate Hygiene & Policy Reconciliation:** Repaired all `65/65` broken `Target:` paths in `skill/evolution/candidates/*.md` and aligned `promotion-policy.md` and `candidates/README.md` with canonical v4.0.0 caps and anti-slop/regression gates.

## v3.1.0 (2026-12-13) — Developer-First CLI, MCP Server, Risk Overlays & Diff/SARIF

- **Composable Cross-Cutting Risk Overlays (`overlays/*.md`):** Added 4 risk overlays (`security.md`, `data-integrity.md`, `privacy.md`, `reliability.md`, each `<= 35` lines) auto-attached alongside 1 primary structural leaf (`<= 2` overlays, max 3 total per batch).
- **Zero-Config CLI, MCP Server & Diff/SARIF:** Added root `package.json` (`npx github:Toroko0/car-audit init` with workspace target auto-detect, lean `technology`-first default pack, `--all` opt-in), zero-dep stdio MCP server (`car-audit mcp` with 5 tools), git diff auditing (`car-audit diff`), and SARIF v2.1.0 export (`car-audit sarif` + Section 6 schema in `core/report-spec.md`).
- **Compact `v: 2` Routers & Scale Guardrails:** Added tuple-encoded `skill/routing-map.json` (<50KB) and software-first `skill/routing-tech.json` (<11KB), domain-leakage and near-duplicate rule checks in `car-audit lint`, and scrubbed 4 leaked Android bullets from `playbooks/technology/software/frontend/performance-and-rendering.md`.
- **Conflict-Free Contribution Workflow:** Added standalone drop-in `skill/evolution/candidates/<slug>.md` PR specification (`evolution/candidates/README.md`) and updated `modes/retro-mode.md` to default community learned-rule submissions to GitHub Issues or drop-in candidate files.

## v3.0.0 (2026-12-06) — Universal Life & Systems Atlas

- **7-Pillar Universal Atlas:** Replaced the 11 flat playbooks with a hierarchical 7-pillar, 30-subdomain, 43-router (`_index.md`), 223-leaf-playbook atlas (`technology`, `business-and-finance`, `operations-and-logistics`, `knowledge-and-communication`, `creative-and-media`, `health-and-lifestyle`, `physical-world`) plus `playbooks/_first-principles-fallback.md`.
- **Deep-Dive Leaf & Router Standards:** Standardized YAML frontmatter (`id`, `pillar`, `subdomain`, `tags`), 6 mandatory H2 sections (`Map`, `Simulate`, `Typical Failures`, `Edge Cases`, `Personas`, `Learned Edge Cases`), `<= 180` lines per leaf, `<= 60` lines per `_index.md`, and updated core caps (`SKILL.md <= 95`).
- **Machine Index & Zero-Dependency CLI v3.0:** Added deterministic `skill/tree.json` and root `llms.txt` generation (`car-audit index` / `index --check`), `search`, `tree`, `status`, recursive `lint` (orphan `_index.md` check, URL allowlist, secret scanner), and selective `--pillars` installs/updates.
- **GitHub-Direct Contribution Loop:** Added `"contribute"` invitation in `core/report-spec.md`, Topic-Gap scaffolding (`S-A`), Mandatory Privacy & Secret Scrubbing Gate, and 3 Remote GitHub Submission Channels in `modes/retro-mode.md`.
- **Evals, CI & Atlas Explorer:** Expanded cross-pillar fixtures (`01`–`07`) with `evals/validate-fixtures.mjs`, upgraded CI PR summary checks, and added the self-contained `docs/index.html` Atlas Explorer.

## Prior Releases

- **v2.x:** Established the 6-step CAR Audit pipeline (`audit-pipeline.md`, `apply-mode.md`, `retro-mode.md`), 11 flat domain playbooks + fallback, `promotion-policy.md`, and zero-dependency `car-audit` CLI (`init`, `update`, `lint`, `status`).