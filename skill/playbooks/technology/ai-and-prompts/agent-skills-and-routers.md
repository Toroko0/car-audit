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
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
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
- Hardcoding a specific vendor model snapshot string inside a reusable `SKILL.md` or subagent definition causes failures when the skill runs on another provider or after model deprecation. Inherit the parent session's model by default or use abstract tier aliases.
- Writing a delegated skill or subagent prompt without specifying its exact return format and completion criteria produces verbose prose that breaks downstream orchestrator parsing. Define an explicit output contract and termination condition in every skill.
- Injecting the full markdown body of dozens of skills into every conversation's system prompt wastes thousands of tokens and dilutes instruction adherence. Load only skill names and one-line descriptions at startup, and read `SKILL.md` on demand when routed.
- Providing overlapping tool function descriptions to LLM tool router causes model to hallucinate or select incorrect tools. Maintain distinct non-overlapping semantic boundaries in tool metadata descriptions.
- Writing broad, overlapping trigger descriptions across multiple agent skills causes semantic routers to load the wrong skill or trigger conflicting instructions. Define mutually exclusive trigger scopes and explicit negative boundaries in skill metadata.
- Truncating system prompts or agent instruction blocks from the top when context windows fill up silently strips safety constraints and tool execution rules. Fix: Pin system prompt instructions permanently at the top of the context window and truncate only dynamic middle conversation turns (sliding window).
- Submitting an unsliced conversation history that exceeds the model context window results in a fatal API rejection. Fix: Implement token counting and semantic chunking to prune older messages before API submission.
- Setting excessively low ef_search query parameters on HNSW vector indexes to optimize search latency severely degrades nearest-neighbor recall accuracy. Fix: Benchmark vector search recall across different ef_search values and enforce a minimum threshold (e.g., ef_search=64) for production queries.
- Generating large structured outputs without handling maximum token limits causes silent JSON truncation and parsing crashes. Fix: Use streaming parsers that tolerate partial JSON or implement a retry loop with pagination.
- Deploying machine learning models to production without continuous feature distribution monitoring allows data drift to silently degrade prediction accuracy over time. Fix: Implement automated Kolmogorov-Smirnov (KS) statistical tests comparing real-time inference inputs against baseline training distributions.
- **[Angle-bracket HTML stripping in path templates (plus fix <pillar> -> {pillar} in skill/SKILL.md:49)]**: - **Angle-bracket HTML stripping in path templates**: URL/path templates using `<variable>` syntax are stripped by HTML-sanitizing web readers, producing broken `//` 404 paths; use `{variable}` placeholders in all markdown path templates.
- **[Catalog-to-pipeline dead step reference]**: - **Catalog-to-pipeline dead step reference**: Trigger: `stress-scenarios.md` cites `Step 2e` telemetry and `Section 0` missing from `audit-pipeline.md` and `report-spec.md`. Failure: literal routers skip coverage logging or fabricate steps. Fix: keep cross-references bidirectional and lint for dangling step/section IDs.
- Long `SKILL.md` descriptions exceeding the 1,024-character discovery budget get truncated in startup prompts, hiding trailing trigger keywords and preventing auto-invocation; front-load primary trigger nouns and keep descriptions concise under 1,024 characters.
- A `SKILL.md` frontmatter `name` that differs from its parent directory name or uses uppercase or underscores fails strict validation and breaks slash-command resolution; enforce lowercase kebab-case `name` matching the parent directory.
- Using YAML multiline block scalars in skill frontmatter description fields causes simple regex-based index parsers to truncate or mangle metadata, leading to silent routing failures. Use single-line strings for all frontmatter description values.
- **[Generated index omits routers and mode docs]**: - **Generated index omits routers and mode docs**: Trigger: a generated flat index (`llms.txt`) is the primary entry point for a read-only reader. Failure: it lists leaf URLs but omits `_index.md` routers and `evolution/` policy docs required by `SKILL.md`. Fix: derive index doc and router lists from the filesystem and assert in CI that every router and mode doc has an index link.
- **[Manifest taxonomy coarser than router tree]**: - **Manifest taxonomy coarser than router tree**: Trigger: a manifest's `subdomain` field groups multiple sub-routers under one label (`software`). Failure: 1-hop lookup cannot resolve the exact sub-router, pushing multi-hop traversal past the `<= 3` round-trip cap. Fix: carry the sub-category layer in the manifest so each leaf resolves through one router.
- **[Orphan scan scoped to one subtree]**: - **Orphan scan scoped to one subtree**: Trigger: a package keeps helper docs (`catalogs/`, `examples/`) beside its `playbooks/` tree while `lint` only scans `playbooks/`. Failure: unreferenced helper docs ship unreachable while validation reports 0 errors. Fix: scan all package docs for inbound references and fail validation on zero-inbound files outside the entry point.
- **[Promotion bookkeeping drifts when the changelog is manual]**: - **Promotion bookkeeping drifts when the changelog is manual**: Trigger: a change adds a Learned Edge Cases bullet or leaf without updating `evolution/changelog.md`; Failure: promotion counters and leaf counts freeze; Fix: fail CI when `playbooks/**` changes leave `changelog.md` untouched.
- **[Report-Apply field contract mismatch]**: - **Report–Apply field contract mismatch**: Trigger: post-audit `apply` references `Ripple Effects`, `Execution Summary Table`, or `Impact` fields absent from `report-spec.md`. Failure: agent invents structure or fails ID/dependency mapping. Fix: bind `apply-mode.md` exclusively to `C`/`A`/`R` IDs or add matching optional fields to `report-spec.md`.
- **[Routing manifest exceeds context budget]**: - **Routing manifest exceeds context budget**: Trigger: a router instructs readers to fetch the full manifest (`tree.json`, ~29.5k tokens) to locate one leaf. Failure: loading the full manifest crowds out guardrails and blows the ~4k-token budget. Fix: serve a filterable manifest so one pillar or subdomain slice fits the budget, and instruct readers to fetch only that slice.
- **[Self-attested structural gates drift after the first merge]**: - **Self-attested structural gates drift after the first merge**: Trigger: a contributor rewrites a leaf and drops a mandatory H2 section while the only guard is a ticked CI box; Failure: lint exits 1 and later PRs inherit a red gate; Fix: restore the section and make lint a required status check.
- Recursive skill loaders that follow symlinks or descend into `references/` and `scripts/` can hit infinite directory loops or register vendored `SKILL.md` files as top-level skills; scan only direct skill roots without following cyclic symlinks.
- Passing un-sanitized JSON schema string inputs directly from an LLM tool call into strongly-typed backend functions causes fatal type casting errors. Fix: Implement strict Pydantic or Zod runtime validation wrappers to parse and coerce LLM tool parameters before dispatching to internal service handlers.
- Including features in training datasets that contain implicit information about the target variable inflates offline validation scores but causes total model failure in production. Fix: Audit feature engineering pipelines to strictly exclude any metrics calculated after the prediction event horizon.
- Merging BM25 keyword search results with dense vector embeddings via simple reciprocal rank fusion without a cross-encoder reranker passes noisy, irrelevant context to LLMs. Fix: Pass top-50 candidate results from hybrid search through a cross-encoder reranking model (like Cohere Rerank) before selecting top-5 prompts.
- Serving raw 32-bit floating point (FP32) transformer models on CPU inference servers causes high latency and memory saturation. Fix: Quantize model weights to INT8 or INT4 precision and compile computational graphs with ONNX Runtime or OpenVINO prior to deployment.
- Splitting documents into fixed-token vector chunks without sentence boundary awareness or chunk overlap cuts key facts in half, destroying RAG context retrieval. Fix: Use semantic recursive character text splitters with a 20% chunk overlap to preserve full sentence context across chunk boundaries.
- Forcing every incoming user prompt into one narrow specialized workflow without an explicit clarify-or-general fallback triggers brittle tool execution on underspecified requests. Define a confidence threshold and ask one targeted clarifying question before executing irreversible actions.
- Forcing a skill router to always pick the highest-scoring domain even when confidence scores are low or tied causes silent misrouting into unrelated playbooks; enforce a minimum confidence gap and route ambiguous queries to a clarifying question or fallback.
- Executing specialized workflows automatically on ambiguous low-confidence classifications wastes turns and modifies wrong targets. Add a confidence gate that asks one brief clarifying question when intent overlaps.
- Requiring a skill router to select a tool or playbook on every message misroutes harmless clarifications into heavy multi-step workflows. Provide an explicit direct-answer fallback route.
- Stuffing dozens of overlapping skill descriptions with vague triggers into one router prompt confuses model selection and invokes the wrong specialist workflow. Write mutually exclusive trigger boundaries with concise negative examples stating when each skill must not be selected.
- Writing vague, catch-all verbs in a skill description triggers false-positive routing on unrelated user requests and wastes context loading irrelevant playbooks. Include explicit negative scope statements describing when not to activate the skill alongside crisp trigger keywords.
- Configuring a domain router with narrow leaf triggers and zero catch-all fallback causes cross-domain requests to either fail routing or pick an unrelated specialist prompt; attach a general first-principles fallback leaf for low-match inputs.
- Describing multiple agent skills with vague overlapping keywords causes routers to dispatch requests to the wrong procedure. Define crisp mutually exclusive scope boundaries and explicit negative triggers.
- Mark destructive or irreversible agent actions as requiring explicit human confirmation before execution and scope tool credentials strictly to minimum target resources. Autonomous delete calls amplify minor prompt misunderstandings into permanent data loss.
- When two agent skills share broad trigger verbs without negative scope exclusions, routers intermittently dispatch requests to the wrong procedure. Define mutually exclusive boundary phrases and explicit do-not-use exclusions in each skill description.

