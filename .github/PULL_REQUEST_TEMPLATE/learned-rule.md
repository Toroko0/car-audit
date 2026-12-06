## Learned Edge Case / Rule Promotion

- **Target leaf playbook:** `skill/playbooks/<pillar>/<subdomain>/<leaf>.md`
- **Signal source:** <!-- e.g., post-audit `contribute`, `retro-mode.md`, or Issue #... -->
- **Summary of rule(s):** <!-- 1–2 line description of the generalized rule -->

## Checklist

- [ ] Target is a leaf playbook under `skill/playbooks/<pillar>/<subdomain>/<leaf>.md` (not an `_index.md` router)
- [ ] Rule added under `## Learned Edge Cases` (`<= 12` bullets total, `<= 2` lines per bullet)
- [ ] Target leaf playbook remains `<= 180` lines
- [ ] Updated `skill/evolution/changelog.md` (and `skill/evolution/candidate-rules.md` if applicable)
- [ ] `node cli/bin/car-audit.js lint` passes with zero errors
- [ ] Privacy & secret scrub verified (no user/org/project/repo names, local paths, credentials, or non-allowlisted URLs)