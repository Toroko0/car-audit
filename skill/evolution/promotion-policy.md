# Skill Evolution & Promotion Policy

Governs how `modes/retro-mode.md` captures, promotes, prunes, and contributes rules across `skill/` without context bloat.

## 1. Hard Size & Structure Caps (Enforced by `car-audit lint`)

| File / Pattern | Max Size / Limit | Structural Invariant |
| :--- | :--- | :--- |
| `SKILL.md` | `<= 95` lines | Valid YAML frontmatter (`name`, `description`); 7-pillar router + fallback |
| `modes/audit-pipeline.md` | `<= 170` lines | 6-step pipeline + multi-hop/`tree.json` routing |
| `core/report-spec.md` | `<= 160` lines | Report skeleton, rubrics, Step 6 stop-and-wait, self-check |
| `modes/apply-mode.md` | `<= 90` lines | Targeted ID patching only; no unapproved edits |
| `modes/retro-mode.md` | `<= 120` lines | Privacy gate, Topic-Gap scaffolding, 3 remote GitHub channels |
| `catalogs/stress-scenarios.md` | `<= 160` lines | Cross-domain stress scenarios |
| `playbooks/**/_index.md` | `<= 60` lines | Zero orphans; NO `## Learned Edge Cases`; valid `playbooks/...` links |
| Leaf `playbooks/**/*.md` | `<= 180` lines | YAML frontmatter (`id`, `pillar`, `subdomain`, `tags`), 6 H2 sections, `## Learned Edge Cases <= 12` bullets |
| `playbooks/_first-principles-fallback.md` | `<= 180` lines | `## Learned Edge Cases <= 12` bullets |
| `evolution/candidate-rules.md` | `<= 30` entries | Pending candidates awaiting promotion or retirement |

## 2. Nested Playbook Path Format

- Standard nested leaf: `playbooks/<pillar>/<subdomain>/<leaf>.md` (e.g., `playbooks/business-and-finance/strategy-and-product/pricing-and-packaging.md`).
- Software sub-category leaf: `playbooks/technology/software/<subcat>/<leaf>.md` (e.g., `playbooks/technology/software/backend/apis-and-contracts.md`).
- Router files: `playbooks/<pillar>/_index.md`, `playbooks/<pillar>/<subdomain>/_index.md` (plus `playbooks/technology/software/<subcat>/_index.md`).

## 3. Promotion & Pruning Rules

1. **Promotion Threshold:** Promote a rule from `evolution/candidate-rules.md` into a target leaf's `## Learned Edge Cases` when it has `>= 2` observed occurrences OR `>= 1` Critical (`C`-level) real-world miss.
2. **Rule Conciseness:** Each promoted bullet in `## Learned Edge Cases` must be `<= 2` lines, domain-generalized, scrubbed of private context, and include trigger + failure + fix.
3. **12-Bullet Cap & Consolidation:** If a leaf's `## Learned Edge Cases` reaches 12 bullets, either merge/generalize two overlapping bullets or graduate durable principles into `## Typical Failures` / `## Edge Cases` before adding a new bullet.
4. **Candidate Pruning:** Retire entries in `evolution/candidate-rules.md` that fail to recur after 10 audits or prove artifact-specific, keeping `<= 30` active entries.
5. **Changelog Compaction:** Increment `Promotions since last compaction` in `evolution/changelog.md` on each promotion; compact superseded notes every 5 promotions.

## 4. Topic-Gap Leaf Creation Rules (`S-A`)

When an audit reveals a recurring domain gap not covered by existing leaves:
1. Verify no existing leaf in `skill/tree.json` already covers `>= 70%` of the topic (prefer extending an existing leaf first).
2. Scaffold `playbooks/<pillar>/<subdomain>/<new-leaf>.md` (`<= 180` lines) with:
   - YAML frontmatter: `id`, `pillar`, `subdomain`, `tags` (5 concrete lowercase tags).
   - `# Domain Playbook: <Title>` and `*Covers: ...*`.
   - All 6 H2 headings: `## Map`, `## Simulate`, `## Typical Failures` table, `## Edge Cases`, `## Personas`, `## Learned Edge Cases`.
3. Register the new leaf in its parent folder's `_index.md` (and keep `_index.md <= 60` lines).
4. Pass the Mandatory Privacy & Secret Scrubbing Gate in `modes/retro-mode.md` before any upstream submission.
5. Regenerate and verify indexes (`car-audit index` and `car-audit lint`) so `skill/tree.json` and `llms.txt` remain in sync.