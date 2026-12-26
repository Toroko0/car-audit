## New Subdomain / Macro-Pillar Proposal

- **Proposed path:** `skill/playbooks/<pillar>/<new-subdomain>/` (or new macro-pillar)
- **Justification:** <!-- Explain why existing pillars/subdomains cannot cover this via new leaves -->
- **Initial leaf playbooks (minimum 3–5):**
  1. `<slug-1>.md` — <!-- scope -->
  2. `<slug-2>.md` — <!-- scope -->
  3. `<slug-3>.md` — <!-- scope -->

## Checklist

- [ ] Created `<new-subdomain>/_index.md` (`<= 60` lines, no `## Learned Edge Cases`, lists all leaves)
- [ ] Registered `<new-subdomain>/_index.md` in parent pillar `_index.md` (and `skill/SKILL.md` if adding a macro-pillar, staying `<= 95` lines)
- [ ] Every new leaf meets the 7–8 section dual-granularity standard (`<= 250` lines, valid YAML frontmatter including `file_types: []` or globs, `## Line-Level & Implementation Checks`, and `## Verification Commands` when `file_types` is non-empty)
- [ ] Regenerated `skill/tree.json`, `skill/routing-map.json`, `docs/tree.json`, and `llms.txt` via `node cli/bin/car-audit.js index`
- [ ] `node cli/bin/car-audit.js lint`, `node cli/bin/car-audit.js validate`, and `node cli/bin/car-audit.js index --check` pass
- [ ] Privacy & secret scrub verified