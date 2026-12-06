---
id: technology/ai-and-prompts/mcp-and-tool-use
pillar: technology
subdomain: ai-and-prompts
tags: [mcp, tool-calling, schemas, idempotency, sandboxing]
---
# Domain Playbook: MCP and Tool Use

*Covers: MCP server tool contracts, JSON parameter schemas, side-effect safety, error payloads, rate limits, and auth boundaries.*

## Map
- **Tool Surface Inventory**: List every exposed tool, transport (stdio/SSE/Streamable HTTP), read vs write classification, and required scopes.
- **Schema & Type Fidelity**: Inspect JSON Schema types, enums, `required` arrays, default values, and description clarity for LLM argument generation.
- **Auth & Secret Boundary**: Verify credentials live in server env/keyring, never passed as LLM arguments or echoed in tool responses.
- **Error & Retry Contract**: Trace how 4xx validation errors, 429 rate limits, and 5xx timeouts return structured actionable messages to the model.
- **Side-Effect & Confirmation Gates**: Identify destructive/external-write tools (delete, send, merge, charge) and confirm dry-run or human approval hooks.

## Simulate
- **Token Overhead Check**: Measure serialized tool definitions across all connected servers; flag if > 40 tools or > 8,000 schema tokens saturate context.
- **Malformed Input Fuzz**: Simulate missing required field, wrong primitive type, path traversal (`../`), and oversized string (100KB); server must return clean JSON-RPC error without crashing.
- **Timeout & Partial Write Test**: Inject a 30s hang or mid-batch failure on a mutating tool; verify idempotency key prevents duplicate records on LLM retry.
- **Pagination & Truncation Math**: Query a list endpoint returning 1,000 items; confirm hard output cap (e.g., <= 25KB or 50 items) + cursor token instead of dumping 200K tokens.
- **Privilege Escalation Trace**: Test calling an admin/write tool from a read-only agent role; verify server-side enforcement blocks it regardless of prompt text.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
|---|---|---|
| Unbounded tool output | `search` returns raw 500KB HTML or full DB table | Instantly overflows context window and drops system instructions |
| Ambiguous parameter names | Parameter named `id` or `target` without format example | Model hallucinates display name instead of UUID/slug |
| Silent exception swallow | Tool returns `"ok"` or empty string on HTTP 500 | Model assumes write succeeded and hallucinates downstream state |
| Non-idempotent write retry | Timeout triggers automatic LLM re-call of `create_order` | Duplicate orders, double charges, or orphaned resources |
| Secret leakage in logs | Auth header or env var returned in debug traceback | Sensitive credentials enter LLM context and user chat transcript |
| Stringly-typed mega-tool | Single `run_action(json_blob)` tool for 20 operations | High schema error rate and impossible per-action permission gating |

## Edge Cases
- **Stdio stdout pollution**: MCP server prints debug `console.log` to stdout instead of stderr, corrupting JSON-RPC framing.
- **Duplicate tool names across servers**: Two MCP servers expose `search`; client namespaces collide or route to wrong server.
- **Stale OAuth token mid-session**: Access token expires during a long multi-step run; server must return re-auth prompt rather than generic 500.
- **Binary / non-UTF8 payload**: Reading a PDF/image/blob tool without base64 or size cap crashes JSON serialization.
- **Windows vs POSIX path arguments**: Tool expects forward-slash repo paths (`skill/SKILL.md`) but model passes `C:\...` local paths.

## Personas
- **Literal Tool Caller**: Passes `null` or empty string `""` for optional parameters unless schema marks them omitted/nullable explicitly.
- **Impatient Retry Agent**: Immediately retries any tool error 3 times with identical arguments unless error message explains *what* to fix.
- **Hostile Prompt Injector**: Uses untrusted web/repo content returned by a `read` tool to trick the model into calling a `write` tool.
- **Read-Only Auditor**: Expects dry-run/preview flags on every state-changing operation before committing.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- *No promoted rules yet.*
