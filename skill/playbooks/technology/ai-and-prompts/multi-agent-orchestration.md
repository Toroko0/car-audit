---
id: technology/ai-and-prompts/multi-agent-orchestration
pillar: technology
subdomain: ai-and-prompts
tags: [multi-agent, orchestration, handoffs, concurrency, deadlocks]
file_types: ["*.py", "*.ts", "*.js", "*.yaml", "*.yml"]
---
# Domain Playbook: Multi-Agent Orchestration

*Covers: Coordinator-worker topologies, parallel fan-out, shared state/message boards, conflict isolation, and termination guarantees.*

## Map
- **Topology & Role Boundaries**: Define coordinator, worker, verifier, and integrator roles with strictly disjoint file/resource ownership.
- **Communication & Wakeup Protocol**: Map synchronous calls vs asynchronous message boards, `@mention` wakeup rules, and state persistence.
- **Workspace Isolation**: Trace whether parallel writers share a working tree, use isolated branches/worktrees, or stream patches through a gateway.
- **Contract & Schema Handshakes**: Identify producer -> consumer dependencies (e.g., schema publisher -> downstream builders -> verifier) and ordering gates.
- **Termination & Escalation Paths**: Verify max-retry budgets, stall detection, quota fallback, and explicit `[done]` / `[blocked]` exit states.

## Simulate
- **Disjoint Ownership Diff**: Intersect file/key write sets across all parallel workers; require 0 overlapping paths (overlap > 0 = merge conflict risk).
- **Deadlock & Starvation Trace**: Simulate a missing `@mention`, dropped message, or circular dependency (`A` waits for `B`, `B` waits for `A`); verify timeout/monitor breaks stall within <= 120s.
- **Ping-Pong Loop Cap**: Count max review-fix cycles between author and verifier; enforce hard cap (e.g., <= 3 rounds) before escalating to coordinator.
- **Message Fan-Out Cost Math**: Calculate `(num_broadcasts * active_agents * avg_tokens)`; flag `@all` broadcasts > 2 per run as context-bloat hazard.
- **Partial Worker Failure**: Kill or stall 1 of N workers mid-run; confirm coordinator detects missing `[done]` and reassigns without corrupting completed work.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
|---|---|---|
| Shared-branch concurrent edits | Two workers push to same branch or edit same file | Merge conflicts, overwritten commits, lost deliverables |
| Unbounded `@all` chatter | Agents post greetings, "ack", or status to `@all` | Wakes idle agents repeatedly, burning quota and context |
| Cold-start under-specified brief | Worker spawned without schema, paths, or done criteria | Worker invents incompatible formats requiring full rework |
| Polling loop instead of sleep | Worker calls `read_board` repeatedly while waiting | Exhausts turn/token limits before upstream worker finishes |
| Missing schema handshake | Downstream agents build before producer locks JSON schema | Integration failure across 10+ generated files |
| Self-verified output | Author marks own deliverable verified without peer check | Blind spots in line caps, syntax, and contract parity |

## Edge Cases
- **Asymmetric tool permissions**: Coordinator has MCP/GitHub write access while spawned subagents do not; requires gateway delivery protocol.
- **Stale `since` cursor on wait**: Agent passes board head instead of last-read sequence number and sleeps through messages posted mid-turn.
- **Context compaction mid-swarm**: Long orchestration triggers compaction; agents lose unpersisted contracts unless recorded on board/files.
- **Orphaned helper subagents**: Parent worker finishes or is killed without cleaning up helpers it spawned.
- **Duplicate work claiming**: Two idle workers grab the same unassigned task simultaneously without an atomic claim post.

## Personas
- **Coordinator**: Holds global plan and merge authority; must stay thin and never write worker deliverables inline unless acting as gateway.
- **Shard Worker**: Owns an isolated slice; needs exact schema, zero ambiguity, and strict exit criteria.
- **Skeptical Verifier**: Read-only reviewer that rejects missing fields, cap violations, and broken cross-references with line-exact defects.
- **Stall Monitor**: Passive watchdog that wakes only on silence thresholds to nudge the single blocking agent.

## Line-Level & Implementation Checks
- **Disjoint write-set enforcement**: Check coordinator/orchestrator task configs ensure no two concurrent workers share a mutable file path, branch, or database key prefix.
- **Cursor & `since` monotonicity**: Verify message-board wait/poll calls pass the last *read* sequence ID (`since = lastReadSeq`), never `boardHead`, so messages posted mid-turn are not skipped.
- **Bounded retry & loop counters**: Confirm review-fix and handoff loops track an explicit `attempt <= maxRetries` counter and transition to `blocked`/`escalated` rather than looping indefinitely.
- **Resource & helper cleanup**: Check worker teardown paths explicitly `kill`/cancel spawned child agents, background tasks, and temporary worktrees inside `finally` blocks.
- **Atomic state transitions**: Verify task-claiming or status updates use compare-and-swap / lock-guarded writes so two idle workers cannot double-claim the same task.

## Verification Commands
- `pytest -q tests/orchestration/` / `npm test` — runs concurrency, deadlock-timeout, and disjoint-ownership tests.
- `npx tsc --noEmit` / `ruff check .` — catches type mismatches in message schemas and state-machine transitions.
## Learned Edge Cases
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- **Agentic Tool-Retry Loop Burns Token Budget Without Step Cap**: Allowing an autonomous agent to retry failing tool calls indefinitely without a per-task step cap or circuit breaker burns massive token budgets on deterministic errors (e.g., 403 or invalid schema). Enforce `max_steps` and abort after consecutive identical tool errors.
- Spawning multiple writer subagents in the same working directory without isolated git worktrees or disjoint file ownership causes concurrent edits to overwrite each other and corrupt `git` index locks. Give parallel writers isolated workspaces or strict disjoint file scopes.
- **Multi-Agent Missing Recursion Depth Cap**: Permitting worker agents to spawn nested subagents without a `max_depth` or `recursion_limit` budget causes exponential agent fan-out on ambiguous tasks; enforce a strict recursion depth cap and propagate remaining step budgets to children.
- Launching 20+ parallel subagents simultaneously against the same LLM API key saturates tokens-per-minute (TPM) quotas and causes cascading `429 Too Many Requests` failures. Bound parallel agent concurrency with a semaphore and exponential backoff.
- **Multi-Agent Handoff Loops Without Hop Budget**: Allowing peer agents to delegate tasks back and forth without a maximum hop counter or cycle detector causes infinite token-burning loops. Enforce a strict max-hops limit and pass a visited-agent trace on every handoff.
- When an orchestrator re-invokes failing subagents without a hard retry ceiling and shared hop budget, transient tool errors trigger cascading re-delegation loops. Enforce a maximum retry count per delegated task and return structured failure diagnostics to the parent.
- Pairing critic and executor agents without a hard step cap and repeated-error abort lets stalled debates burn token budgets endlessly. Enforce explicit max turns and escalate to the user on stalled retries.
- Passing intermediate findings between subagents exclusively as free-form prose summaries strips original source paths, line numbers, and verbatim quotes, forcing the final verifier to trust ungrounded claims. Enforce a structured handoff schema carrying explicit source references alongside summaries.
- **Multi-Agent Delegation Circular Loop Deadlock**: Allowing agents to delegate subtasks to sibling agents without recursion depth tracking creates infinite handoff loops. Enforce a maximum delegation depth counter and pass lineage metadata in agent call context.
- Dispatching parallel subagents that save outputs to one shared filename creates silent last-writer-wins overwrites. Scope every worker output path with a unique task or conversation identifier.
