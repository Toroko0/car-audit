---
id: technology/ai-and-prompts/multi-agent-orchestration
pillar: technology
subdomain: ai-and-prompts
tags: [multi-agent, orchestration, handoffs, concurrency, deadlocks]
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

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- *No promoted rules yet.*
