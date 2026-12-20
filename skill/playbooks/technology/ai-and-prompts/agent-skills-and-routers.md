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
| Unbounded learned section | `## Learned Edge Cases` grows past 12 bullets | Leaf bloats past cap and buries core simulation heuristics |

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
- **Line-cap enforcement**: Verify `SKILL.md` <= 95 lines, `_index.md` <= 60 lines, and leaf playbooks <= 180 lines; flag any `## Learned Edge Cases` section exceeding 12 bullets.
- **Table-to-filesystem parity**: Confirm every `.md` file in a directory (except `_index.md`) has a corresponding row in its parent `_index.md` table and zero orphan/dead links exist.

## Verification Commands
- `node cli/bin/car-audit.js index --check` — verifies `skill/tree.json` and `llms.txt` parity and frontmatter parsing across all leaves without mutating files.
- `node evals/validate-fixtures.mjs` — validates router schemas, mandatory headings, line caps, and fixture parity.
- `rg -n "\\\\\\\\" skill/ 2>/dev/null || true` — checks for accidental Windows path separators in markdown links or generated paths.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Remote `web_fetch` URL-provenance blocks**: Chat agents whose `web_fetch` policy rejects URLs not returned by a prior search fail to fetch `tree.json`-derived leaf paths; instruct agents to run a `web_search` for the literal path first or include explicit leaf URLs in zero-install prompts.
- **Zero-install vs. local-state mode mismatch**: Routing read-only zero-install chat sessions to local-mutation modes (`retro-mode.md` / `candidate-rules.md`) fails without a filesystem; explicitly gate local-evolution modes behind `car-audit init` and fall back to text-only contribution output.
- **Fence-blind structural checks**: A required heading satisfied only inside a fenced code block passes `car-audit lint` and `validate-fixtures.mjs`, so a structurally broken playbook ships green while the same blind spot false-positives on fenced examples; strip fenced regions before heading and bullet counting.
- **Verification commands that mutate the audited tree**: A leaf whose `## Verification Commands` names a generator (`car-audit index` rather than `index --check`) makes a read-only audit rewrite the target's tracked files and silently revert local edits; prescribe only non-mutating flags and treat any write-capable command as prohibited during an audit.
- **Extension-glob routing fan-out**: When `file_types` use extension globs (`*.md`), one artifact type matches 100+ leaves, so "load every matching leaf" breaks the context budget while an alphabetical tie-break returns an unrelated leaf; rank by pattern specificity, cap the loaded set, and state one cardinality rule across the entry docs.
- **Structural counters measuring the wrong unit**: When an enforcement counter counts list items and headings instead of the documented table rows, the hard cap it guards never fires and can false-positive on the other format; count the unit the target file actually uses and test both formats.
- **Agent Cyclic Tool Loop**: Allowing an autonomous agent to execute tool calls without enforcing backoff strategies or max-turn limits leads to infinite loops when a tool repeatedly returns recoverable errors. Fix: Enforce a strict maximum iteration depth (e.g., max 5 turns per tool call) and halt execution with a structured fallback prompt if errors persist.
- **Overlapping Skill Trigger Keywords Route Prompts to Wrong Agent**: Defining multiple agent skills with generic overlapping trigger phrases ("analyze code", "debug") causes the router to dispatch requests to the wrong skill. Give each skill mutually exclusive trigger conditions and negative examples ("Don't use for...").
- **Agent Router Without Confidence Threshold Dispatches Wrong Skill**: Always picking the top-1 scoring skill in an agent router without a minimum confidence threshold forces unrelated queries into a mismatched playbook. Set a fallback threshold and route low-confidence queries to a general first-principles handler.
- **Keyword-Based Skill Router Triggered by Negated Terms**: Routing prompts using bag-of-words keyword matching without handling negation ("do not use Docker", "without Kubernetes") dispatches requests to the negated skill's playbook. Weight negated phrases negatively or use semantic intent classification.
- **Skill Router Overrides Explicit User Slash-Command Selection**: Running semantic skill routing even when the user explicitly invoked a `/skill-name` slash command can divert the request to a different playbook. Bypass semantic routing whenever an explicit skill invocation is present.
- **Agent Router Descriptions With Overlapping Trigger Verbs**: Writing multiple skill or tool router descriptions with generic overlapping trigger phrases causes nondeterministic misrouting where the wrong workflow executes for ambiguous prompts. Define mutually exclusive scope boundaries, include explicit negative non-trigger examples, and test routing accuracy with adversarial paraphrases.
