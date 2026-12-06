# Contributing to C.A.R. Audit

Thank you for helping make `car-audit` sharper! Because `car-audit` is engineered for **zero prompt bloat**, every contribution follows the same discipline as our internal `evolution/promotion-policy.md`.

## Ways to Contribute

1. **Upstream a Learned Edge Case:** Graduated a battle-tested rule (`Hits >= 2` or Fast-Track) in your local `evolution/candidate-rules.md`? Submit a PR targeting the relevant `skill/playbooks/<domain>.md` or `skill/catalogs/stress-scenarios.md` using the *Learned Rule* PR template.
2. **Add a Domain Playbook:** Create a new focused playbook under `skill/playbooks/` (≤ 110 lines) following the standard sections (`Map`, `Simulate`, `Typical Failures`, `Edge Cases`, `Personas`, `Learned Edge Cases`) and register it in `skill/SKILL.md`.
3. **Add Eval Fixtures:** Add realistic flawed or intentionally clean artifacts under `evals/fixtures/` so regressions can be caught automatically.
4. **Improve CLI / Tooling:** Enhance harness installers, linters, or MCP integrations in `cli/`.

## Mandatory PR Checklist

Before opening a pull request, run the built-in budget and link linter:

```bash
node cli/bin/car-audit.js lint
```

Your PR must pass all checks:
- **Zero project trivia:** Strip all private repo names, file names, or company-specific details from learned rules.
- **Hard line budgets:** Every file must stay within the caps defined in `skill/evolution/promotion-policy.md`.
- **No broken internal links:** Every relative path referenced in `skill/` must resolve to an existing file.
- **Single source of truth:** Never duplicate rubrics, line caps, or playbook tables across multiple files.
