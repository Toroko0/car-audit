# Domain Playbook: Technical Systems

*Covers: software, mobile/web apps, automation bots, data pipelines, infrastructure, APIs, databases, and spreadsheets.*

## Map
Components and ownership; interfaces/contracts; data model and state storage; request/job/event flows; config and environments; internal/third-party dependencies; error handling and retries; security surface (authN/authZ, secrets, input trust); observability; deployment/rollback; performance budget.

## Simulate
- **End-to-end trace:** follow one transaction through every hop and note failure modes at each boundary.
- **Live execution (when available):** in an isolated scratch copy—never the original—run existing tests, linters, type checks, fresh setup, and normal/empty/malformed/large inputs (avoid destructive or external network side effects). If unavailable, perform a strict line-by-line dry-run trace and state `static/simulated only` in Section 0.
- **Failure injection:** simulate each dependency timing out, crashing, or returning malformed/partial data.
- **State & concurrency:** test duplicate submissions, concurrent edits, interrupted writes, and retries after partial success (idempotency).
- **Data lifecycle:** trace create → migrate → grow → backup → **restore** (verify restore actually works) → delete.
- **Spreadsheets & models:** recalculate totals, trace formula chains, test zero/negative/extreme inputs, and spot hardcoded constants or non-expanding ranges.

## Typical Failures
Swallowed errors (silent failure); unvalidated inputs; missing idempotency; unbounded growth (logs, caches, tables); implicit ordering; environment drift; missing observability or rollback; secrets in source; tight coupling; hidden SPOFs.

## Edge Cases
Empty DB/first run; long strings and special chars; Unicode and RTL layouts; time zones, DST, clock skew, leap years, month ends; currency/precision rounding; offline/flaky networks; permission errors; low memory/disk; partial rollouts and version skew.

## Personas
Onboarding developer; 3 a.m. on-call operator; user on a slow/offline device; malicious attacker; maintainer one year later.

## Learned Edge Cases
*(Cap: ≤12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
