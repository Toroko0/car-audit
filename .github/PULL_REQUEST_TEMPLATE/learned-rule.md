## Upstream Learned Rule Proposal

- **Target File:** `skill/playbooks/<domain>.md` (or `skill/catalogs/stress-scenarios.md`)
- **Signal Type:** `False Negative (Miss)` | `False Positive (Noise)` | `High-ROI Pattern`
- **Graduation Basis:** `Hits >= 2 across distinct contexts` | `Fast-Track (Foundational Blocker / Silent Failure / Critical FP)`

### Generalized Rule (≤ 2 lines, zero project trivia)
> <paste exact bullet here>

### Checklist
- [ ] Stripped of all project-specific names, repos, and variables
- [ ] Updated `skill/evolution/changelog.md` and incremented compaction counter
- [ ] `node cli/bin/car-audit.js lint` passes with 0 errors
