# Conflict-Free Candidate Rule Contributions

To avoid merge conflicts on shared leaf playbooks (`## Learned Edge Cases <= 12`, `<= 8,192` bytes, zero `-part-N.md` shards) and `evolution/candidate-rules.md`, submit each learned edge case or false-positive fix as a **standalone drop-in file** under `skill/evolution/candidates/<slug>.md` (or via a GitHub Issue).

Maintainers review, deduplicate, and consolidate accepted candidates into target leaf `## Learned Edge Cases` sections or `skill/rules-catalog.json` during periodic batch releases (per `evolution/promotion-policy.md` v4.0.0).

## Drop-In File Format (`skill/evolution/candidates/<slug>.md`)

- **Filename:** Use a unique lowercase kebab-case slug describing the failure class (e.g., `skill/evolution/candidates/<slug>.md`; never edit `README.md` or `evolution/candidate-rules.md` in community PRs).
- **Mandatory Privacy Gate:** Strip all user, company, project, and repo names, internal domains, local disk paths, and credentials per `modes/retro-mode.md`. Use only neutral examples (`example.com`, `localhost`).
- **Required Fields** (validated automatically by `car-audit lint`):

```markdown
# Candidate: <Short Generalized Pattern Title>

Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: <Trigger + failure mechanism + concrete fix in <= 2 concise lines.>
Source Context: <Generic anonymized context, e.g. SaaS billing webhook handler>
Evidence: <Verified minimal counterexample, test output, or recurring observation>
```

## Pre-PR Checklist

1. **Match the target domain:** Never place mobile/Android rules in web `frontend/` or `backend/`, or app-runtime trivia in `infra-and-sre/` (`car-audit lint` rejects domain leakage).
2. **Avoid duplicates:** Search existing leaves first with `car-audit search "<keywords>"` and keep `Rule:` concise (`<= 2` lines).
3. **Run validation:** Execute `node cli/bin/car-audit.js lint` (or `car-audit lint`) to confirm privacy scrubbing, required `Target:` / `Rule:` fields, and zero secret or unallowlisted URL violations.
