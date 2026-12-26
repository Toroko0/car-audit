## New Leaf Playbook Summary

- **Target path:** `skill/playbooks/<pillar>/<subdomain>/<slug>.md`
- **Parent `_index.md` updated:** `skill/playbooks/<pillar>/<subdomain>/_index.md`
- **Topic Gap rationale:** <!-- Why existing leaves do not cover this topic -->

## Checklist

- [ ] Valid YAML frontmatter (`id`, `pillar`, `subdomain`, `tags` with 5 lowercase tags, `file_types` array or `[]`)
- [ ] Leaf file is `<= 250` lines and includes `# Domain Playbook: <Title>`, `*Covers: ...*`, and all mandatory H2 headings (`## Map`, `## Simulate`, `## Typical Failures`, `## Line-Level & Implementation Checks`, `## Verification Commands` when `file_types` is non-empty, `## Edge Cases`, `## Personas`, `## Learned Edge Cases`)
- [ ] Quantitative checks / verification recipes included in `## Simulate` and 5–8 rows in `## Typical Failures`
- [ ] Leaf is registered in its parent `_index.md` router (`<= 60` lines, no `## Learned Edge Cases`)
- [ ] Regenerated `skill/tree.json`, `skill/routing-map.json`, `docs/tree.json`, and `llms.txt` via `node cli/bin/car-audit.js index`
- [ ] `node cli/bin/car-audit.js lint`, `node cli/bin/car-audit.js validate`, and `node cli/bin/car-audit.js index --check` pass
- [ ] Privacy & secret scrub verified (no proprietary names, tokens, or non-allowlisted URLs)