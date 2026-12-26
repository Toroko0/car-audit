---
id: technology/software/backend/cli-and-developer-tools-part-2
pillar: technology
subdomain: backend
tags: [cli, dx, exit-codes, tty, packaging]
file_types: ["*.py", "*.ts", "*.js", "*.go", "*.rs", "*.sh", "Makefile"]
---
# Domain Playbook: Cli And Developer Tools (Part 2)

*Covers: Additional edge cases overflowed from `cli-and-developer-tools.md`.*

## Map
- Identify modules, entry points, and configuration relevant to cli and developer tools (part 2).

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
- Route status messages, warnings, and interactive progress spinners strictly to stderr while reserving stdout purely for structured machine-readable command output. Mixing decorative banners into stdout breaks JSON piping and shell automation scripts.

*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- When developer CLIs catch exceptions, print red text, and return exit code 0, automated pipelines silently proceed as if the step passed; always exit with a distinct non-zero status code on failure.
- Writing streaming logs to stdout without flushing behaves as line-buffered on a terminal but switches to block-buffered when piped, stalling downstream readers until the buffer fills. Flush stdout explicitly after each emitted record or use line-buffered output mode for streaming commands.

