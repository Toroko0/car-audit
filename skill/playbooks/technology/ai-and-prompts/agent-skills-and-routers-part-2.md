---
id: technology/ai-and-prompts/agent-skills-and-routers-part-2
pillar: technology
subdomain: ai-and-prompts
tags: ["ai-and-prompts", "edge-cases", "audit", "part-2", "overflow"]
file_types: ["*.ts", "*.tsx", "*.js", "*.css"]
---
# Domain Playbook: Agent Skills And Routers (Part 2)

*Covers: Additional edge cases overflowed from `agent-skills-and-routers.md`.*

## Map
- Identify modules, entry points, and configuration relevant to agent skills and routers (part 2).

## Simulate
- Trace failure states, boundary inputs, concurrency races, and lifecycle interruptions.

## Typical Failures
| Failure Mode | Signal | Impact |
| :--- | :--- | :--- |
| Unhandled boundary state | Missing guard or cleanup | Runtime crash or stale state |

## Edge Cases
- Verify error handling, resource cleanup, and version/platform compatibility gates.

## Personas
- **End User**: Expects reliable, responsive behavior without silent failures or crashes.

## Line-Level & Implementation Checks
- Check guards, nullability, bounds, thread affinity, and cleanup in `finally`/teardown hooks.

## Verification Commands
```bash
npm test
```

## Learned Edge Cases
- Gate operational skills with explicit action-intent conditions so purely factual or conceptual questions answer directly without invoking workspace scans or CLI commands. Over-eager tool routing adds latency and unnecessary side-effect risk.
- When an agent router injects whole multi-hundred-line skill files on every turn without deduplication or token budgets, context windows fill with stale instructions and drown out the user's actual request; track loaded skill IDs per session and enforce a hard injection budget.

*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
