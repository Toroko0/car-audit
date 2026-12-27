# Skill Evolution & Promotion Policy (v4.0.0)

Governs how `modes/retro-mode.md` captures, promotes, prunes, and contributes rules across `skill/` without context bloat or quality decay.

## 1. Hard Size & Structure Caps (Canonical v4.0.0 — Enforced by `car-audit lint`)

| File / Pattern | Max Size / Limit | Structural Invariant |
| :--- | :--- | :--- |
| `SKILL.md` | `<= 95` lines (`<= 800` tok target) | Valid YAML frontmatter (`name`, `description`); 7-pillar router + fallback |
| `modes/audit-pipeline.md` | `<= 170` lines | 6-step pipeline; `execute_commands = false` default |
| `core/report-spec.md` | `<= 160` lines | Report skeleton, `evidence_quote` + `guard_search_proof`, Coverage Receipt |
| `modes/apply-mode.md` | `<= 90` lines | Targeted ID patching only; untrusted-data framing |
| `modes/retro-mode.md` | `<= 120` lines | Privacy gate, Topic-Gap scaffolding, 3 remote GitHub channels |
| `catalogs/stress-scenarios.md` | `<= 160` lines | Cross-domain stress scenarios (on-demand) |
| `playbooks/**/_index.md` | `<= 60` lines | Zero orphans; NO `## Learned Edge Cases`; valid `playbooks/...` links |
| Leaf `playbooks/**/*.md` | `<= 180` lines, `<= 8,192` B, max line `<= 400` chars | YAML frontmatter (`id`, `pillar`, `subdomain`, `tags`, `file_types`), 6 core H2 sections + `## Line-Level & Implementation Checks` + `## Verification Commands` (when `file_types` non-empty), `## Learned Edge Cases <= 12` bullets. **Zero `-part-N.md` overflow shards.** |
| `playbooks/_first-principles-fallback.md` | `<= 180` lines, `<= 8,192` B | `## Learned Edge Cases <= 12` bullets |
| `rules-catalog.json` | Valid JSON schema (`v: 1`) | Long-tail unique, non-slop, non-duplicate rules referencing valid `leafId`s |
| `evolution/candidate-rules.md` | `<= 30` rows | Pending candidates awaiting promotion or retirement |
| `evolution/candidates/*.md` | Valid existing `Target:` path | Zero control chars, zero secrets, required fields per `candidates/README.md` |

## 2. Two-Tier Knowledge Model (Core Leaves vs. Searchable Catalog)

1. **Curated Core Leaves (`playbooks/**/*.md`):** Each leaf stays `<= 8,192` bytes, `<= 180` lines, `<= 12` `## Learned Edge Cases` bullets, max line `<= 400` chars. Overflowing into `-part-N.md` sibling shards is prohibited.
2. **Long-Tail Catalog (`rules-catalog.json` → compiled `rules.json`):** Unique, non-slop, non-duplicate rules beyond a leaf's 12 curated bullets live in `skill/rules-catalog.json` (`{ id, leafId, pillar, subdomain, severity, title, text, fix, fileTypes, tags }`). `car-audit index` compiles both curated leaves and `rules-catalog.json` into `skill/rules.json` for token-budgeted rule retrieval.

## 3. Promotion, Quality & Pruning Gates

1. **Promotion Threshold:** Promote a rule only when it has **`>= 2` distinct `Source Context`s** OR **`>= 1` Critical (`C`-level) real-world miss with a verified minimal counterexample**, plus a **conflict check** against existing rules in the target leaf.
2. **Anti-Slop & Specificity:** Every rule must specify a concrete trigger, failure mechanism, and actionable fix. Template/Mad-Libs filler, placeholder text, ASCII control chars, and double-prefixed bullets are rejected.
3. **Deduplication & Domain Ownership:** Reject exact duplicates and near-duplicates (`TF-IDF cosine >= 0.45` within the same leaf family or `>= 0.68` cross-leaf). Relocate framework-specific rules (e.g., Compose, iOS/Swift, DNS, Room) to their owning leaf.
4. **12-Bullet Core Cap & Byte Budget:** When a leaf hits 12 bullets or `8,192` bytes, promote the highest-signal rule into the markdown leaf and move lower-ranked unique rules to `rules-catalog.json` (never raise leaf caps or create `-part-N.md` shards).
5. **Regression Eval Gate:** Bulk imports or promotions must pass `npm run lint`, `npm run index:check`, `npm run evals`, and zero regression on held-out routing (`Recall@1/@3`, `Overlay_F1`) and clean-control false-positive rate.
6. **Candidate Hygiene:** Every `evolution/candidates/*.md` must point to an existing `playbooks/...` `Target:` path; `evolution/candidate-rules.md` stays `<= 30` rows (retire stale `Hits: 1` entries after 10 audits).
7. **Changelog Compaction:** Increment `Promotions since last compaction` in `evolution/changelog.md` on each promotion; compact superseded notes every 5 promotions.

## 4. Topic-Gap Leaf Creation Rules (`S-A`)

When an audit reveals an unmatched file/artifact type or recurring domain gap:
1. Verify no existing leaf in `skill/tree.json` already covers `>= 70%` of the topic (prefer extending an existing leaf or adding a catalog rule first).
2. Scaffold `playbooks/<pillar>/<subdomain>/<new-leaf>.md` (`<= 180` lines, `<= 8,192` B) with YAML frontmatter (`id`, `pillar`, `subdomain`, `tags` [5 concrete lowercase tags], `file_types`), `# Domain Playbook: <Title>`, `*Covers: ...*`, all 6 core H2 headings + `## Line-Level & Implementation Checks` + `## Verification Commands` (when `file_types` is non-empty).
3. Register the new leaf in its parent `_index.md` (`<= 60` lines, zero orphans).
4. Pass the Mandatory Privacy & Secret Scrubbing Gate in `modes/retro-mode.md` before any upstream submission.
5. Regenerate and verify indexes (`car-audit index`, `car-audit index --check`, and `car-audit lint`).