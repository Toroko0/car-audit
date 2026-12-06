---
id: knowledge-and-communication/writing-and-comms/api-docs-and-readmes
pillar: knowledge-and-communication
subdomain: writing-and-comms
tags: [documentation, api-reference, readme, quickstart, developer-experience]
---
# Domain Playbook: API Docs and READMEs
*Covers: Developer quickstarts, REST/GraphQL/RPC references, SDK READMEs, auth setup, error catalogs, and migration guides.*

## Map
- **Reader Goal vs. Author Structure**: Inventory the top 3 reader paths (first 5-minute install/hello-world, exact endpoint/parameter lookup, error debugging) and verify they precede internal architecture lore.
- **Prerequisites & Environment Contract**: Extract every OS, runtime version, port, env var, auth scope, and rate limit required before step 1 executes.
- **Copy-Paste Execution Chain**: Trace every command, payload, and response snippet end-to-end against `http://localhost:3000` or `https://api.example.com/v1` placeholders; flag missing imports, unescaped quotes, or stale flags.
- **Auth & Secret Hygiene**: Verify auth headers use safe placeholders (`<API_KEY>`, `<ACCESS_TOKEN>`) with explicit token lifetimes, rotation steps, and least-privilege scopes.
- **Error & Edge Behavior**: Map status codes (`400`, `401`, `403`, `404`, `409`, `422`, `429`, `5xx`), pagination cursors, idempotency keys, and breaking-change versioning rules.

## Simulate
1. **2-Minute Skim Test**: Read only the title, H1/H2 headings, bold text, and code blocks. Score whether a reader can identify (a) what the tool does, (b) exact install command, and (c) first working call in `<= 120s`. Fail if core purpose is buried past line 25.
2. **Time-to-First-Call (TTFC) Budget**: Count distinct setup steps before the first `200 OK` or working output. Target `<= 5` steps and `<= 5 minutes` on a clean container; flag hidden prerequisites (Docker daemon, seeded DB, unlisted build tools) that inflate TTFC `> 15 min`.
3. **Snippet Completeness Audit**: For every code block, check `imports + client init + auth + request + expected output + error handling`. Compute `% runnable verbatim`; require `100%` for Quickstart and `>= 90%` for reference examples.
4. **Claim-Evidence Check**: Cross-check every claimed feature, CLI flag, default value, and latency/rate-limit number against the actual schema, OpenAPI spec, or code entry point.
5. **Fresh-Clone Simulation**: Walk step 1 through teardown on a clean environment with zero pre-installed global packages or `.env` files.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
|---|---|---|
| Buried Quickstart | 80 lines of motivation/history before install | Readers bounce within 60 seconds without running code |
| Ghost Prerequisite | Step 2 fails on missing `jq`, `cmake`, or env var | Clean-machine users stall with opaque shell errors |
| Happy-Path-Only Reference | Endpoint shows `200` payload, omits `4xx`/`429` | Integrators build fragile clients that crash on retries |
| Stale Flag Drift | README shows `--config` after CLI renamed to `--spec` | Copy-paste fails immediately; erodes trust in all docs |
| Leaky Example Creds | Sample curl includes realistic token prefix or live URL | Users paste prod keys or scanners trip secret alerts |
| Unbounded List Response | Example omits `limit`/`cursor` pagination contract | Clients silently drop records past page 1 |

## Edge Cases
- **Zero-Context Forward**: An engineer receives only a deep link to an endpoint anchor; does that section state base URL, auth header, and content-type?
- **Breaking Upgrade / Deprecation**: Docs lack a v1-to-v2 diff table, sunset date, and fallback behavior for pinned SDKs.
- **Windows vs. POSIX Shell Drift**: Curl examples use single-quoted JSON or `export VAR=...` that fail verbatim in PowerShell.
- **Rate Limit & Webhook Retries**: Docs claim "real-time webhooks" without stating retry backoff schedule, signature header verification, or duplicate delivery handling.

## Personas
- **Impatient First-Time Evaluator**: Gives the README 90 seconds to install and run one call before choosing a competitor.
- **Hostile Integrator at 2 AM**: Debugging a `422` or `429` in production; reads only the error table and retry rules.
- **Literal Automated Codegen / LLM Agent**: Follows documented parameter names, types, and defaults verbatim with zero human intuition.
- **Security Reviewer**: Scans every snippet for overly broad scopes (`admin:*`), insecure `http://` prod examples, and unsafe secret storage.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
