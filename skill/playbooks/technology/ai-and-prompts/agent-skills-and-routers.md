---
id: technology/ai-and-prompts/agent-skills-and-routers
pillar: technology
subdomain: ai-and-prompts
tags: [agents, skills, routing, progressive-disclosure, context-budget]
file_types: ["SKILL.md", "_index.md", "tree.json"]
---
# Domain Playbook: Agent Skills and Routers

*Covers: Multi-hop skill routers, progressive disclosure trees, trigger descriptions, leaf budgets, and zero-orphan link integrity.*

## Map
- **Discovery & Entrypoint**: Inspect root `SKILL.md` frontmatter (`name`, `description`), trigger keywords, and top-level routing table before loading any leaf.
- **Hierarchy & Hop Count**: Trace hops from root -> pillar `_index.md` -> subdomain `_index.md` -> leaf playbook; enforce max 3-4 hops or 1-hop `tree.json` lookup.
- **Context Budget Accounting**: Measure line/token weight of always-loaded instructions vs on-demand leaf files, scripts, and references.
- **Scope & Overlap Boundaries**: Map mutually exclusive routing criteria across sibling skills and fallback rules (`_first-principles-fallback.md`) when no leaf matches.
- **Link & Registry Integrity**: Verify every directory has an `_index.md` registering 100% of child files/subdirs with zero dangling paths.

## Simulate
- **Context Footprint Math**: Sum always-loaded root + 1 router + 2 leaf files; verify total stays <= 500 lines (~4,000 tokens) and root `SKILL.md` <= 95 lines, `_index.md` <= 60 lines, leaf <= 180 lines.
- **Trigger Precision Test**: Run 10 realistic prompts (5 in-scope, 3 adjacent-domain, 2 ambiguous/out-of-scope); require >= 90% top-1 route accuracy without loading > 2 leaves per query.
- **Orphan & Dead-Link Scan**: Recursively diff filesystem children against `_index.md` markdown table entries; expect 0 unindexed files and 0 broken relative paths.
- **Latency / Hop Budget**: Count sequential tool/network fetches from cold start to first actionable leaf rule; must complete in <= 3 round-trips (or 1 via manifest).
- **Precedence Conflict Dry-Run**: Inject a rule in root `SKILL.md` that collides with a leaf rule and confirm explicit precedence order resolves it deterministically.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
|---|---|---|
| Monolithic skill dump | Root file exceeds 200 lines or embeds all domain rules | Context rot, forgotten guardrails, wasted tokens on every turn |
| Vague trigger description | Description says "helps with tasks" without domain nouns | Missed auto-invocation or false triggers on unrelated prompts |
| Orphaned leaf file | New `.md` added without updating parent `_index.md` | Agent never discovers the leaf during progressive traversal |
| Overlapping sibling routes | Two rows match "API design" with no tie-breaker | Non-deterministic routing or loading 4+ leaves simultaneously |
| Circular router links | Subdomain `_index.md` points back up without leaf target | Infinite traversal loop or premature fallback to generic advice |
| Unbounded learned section | `## Learned Edge Cases` grows past 50 bullets | Leaf bloats past cap and buries core simulation heuristics |

## Edge Cases
- **Multi-domain compound prompt**: E.g., "audit a mobile app's SQLite sync and Stripe checkout" requires loading at most 2 leaves without cross-contaminating rules.
- **Zero-install remote fetch**: Agent runs in a read-only chat without local filesystem; paths must resolve identically relative to repo `skill/` root.
- **Fallback trigger**: Novel domain not in any router must cleanly route to first-principles fallback rather than forcing a bad leaf match.
- **OS path separator skew**: Windows backslashes (`\`) in generated indexes break URL/POSIX resolution; enforce forward slashes (`/`) everywhere.
- **Partial pillar installation**: User installed only 2 of 7 pillars; router must handle missing sibling directories gracefully without crashing.

## Personas
- **Literal Router**: Follows only exact keyword matches in routing tables; misses synonyms ("K8s" vs "Kubernetes") unless tags/covers list them.
- **Lazy Loader**: Stops at the pillar `_index.md` and guesses leaf rules instead of fetching the leaf file.
- **Greedy Context Packer**: Loads every leaf in a subdomain "just in case", blowing the token budget before reading the user artifact.
- **First-Time Agent**: Operates with zero prior repo memory over raw HTTP; relies solely on `SKILL.md`, `tree.json`, and `_index.md` tables.

## Line-Level & Implementation Checks
- **Frontmatter key completeness**: Verify every leaf starts at line 1 with `---`, includes `id`, `pillar`, `subdomain`, `tags`, and `file_types` (inline YAML array), and closes cleanly with `---` before the `#` title.
- **Relative path POSIX normalization**: Check every markdown link and `tree.json` path uses forward slashes `/` (no Windows `\`), has no leading `./` mismatch, and resolves to an existing file on disk.
- **Line-cap enforcement**: Verify `SKILL.md` <= 95 lines, `_index.md` <= 60 lines, and leaf playbooks <= 250 lines; flag any `## Learned Edge Cases` section exceeding 50 bullets.
- **Table-to-filesystem parity**: Confirm every `.md` file in a directory (except `_index.md`) has a corresponding row in its parent `_index.md` table and zero orphan/dead links exist.

## Verification Commands
- `node cli/bin/car-audit.js index --check` — verifies `skill/tree.json` and `llms.txt` parity and frontmatter parsing across all leaves without mutating files.
- `node evals/validate-fixtures.mjs` — validates router schemas, mandatory headings, line caps, and fixture parity.
- `rg -n "\\\\\\\\" skill/ 2>/dev/null || true` — checks for accidental Windows path separators in markdown links or generated paths.
## Learned Edge Cases
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- A `SKILL.md` frontmatter `name` that differs from its parent directory name or uses uppercase or underscores fails strict validation and breaks slash-command resolution; enforce lowercase kebab-case `name` matching the parent directory.
- **Promotion bookkeeping drifts when the changelog is manual**: Trigger: a change adds a Learned Edge Cases bullet or leaf without updating `evolution/changelog.md`; Failure: promotion counters and leaf counts freeze; Fix: fail CI when `playbooks/**` changes leave `changelog.md` untouched.
- **Catalog-to-pipeline dead step reference**: Trigger: `stress-scenarios.md` cites `Step 2e` telemetry and `Section 0` missing from `audit-pipeline.md` and `report-spec.md`. Failure: literal routers skip coverage logging or fabricate steps. Fix: keep cross-references bidirectional and lint for dangling step/section IDs.
- **Skill Router Overrides Explicit User Slash-Command Selection**: Running semantic skill routing even when the user explicitly invoked a `/skill-name` slash command can divert the request to a different playbook. Bypass semantic routing whenever an explicit skill invocation is present.
- **Report–Apply field contract mismatch**: Trigger: post-audit `apply` references `Ripple Effects`, `Execution Summary Table`, or `Impact` fields absent from `report-spec.md`. Failure: agent invents structure or fails ID/dependency mapping. Fix: bind `apply-mode.md` exclusively to `C`/`A`/`R` IDs or add matching optional fields to `report-spec.md`.
- **Manifest taxonomy coarser than router tree**: Trigger: a manifest's `subdomain` field groups multiple sub-routers under one label (`software`). Failure: 1-hop lookup cannot resolve the exact sub-router, pushing multi-hop traversal past the `<= 3` round-trip cap. Fix: carry the sub-category layer in the manifest so each leaf resolves through one router.
- **Angle-bracket HTML stripping in path templates**: URL/path templates using `<variable>` syntax are stripped by HTML-sanitizing web readers, producing broken `//` 404 paths; use `{variable}` placeholders in all markdown path templates.
- Long `SKILL.md` descriptions exceeding the 1,024-character discovery budget get truncated in startup prompts, hiding trailing trigger keywords and preventing auto-invocation; front-load primary trigger nouns and keep descriptions concise under 1,024 characters.
