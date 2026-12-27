---
id: technology/ai-and-prompts/mcp-and-tool-use
pillar: technology
subdomain: ai-and-prompts
tags: [mcp, tool-calling, schemas, idempotency, sandboxing]
file_types: ["*.py", "*.ts", "*.js", "*.go", "*.json"]
---
# Domain Playbook: MCP and Tool Use

*Covers: MCP server tool contracts, JSON parameter schemas, side-effect safety, error payloads, rate limits, and auth boundaries.*

## Map
- **Tool Surface Inventory**: List every exposed tool, transport (stdio/SSE/Streamable HTTP), read vs write classification, and required scopes.
- **Schema & Type Fidelity**: Inspect JSON Schema types, enums, `required` arrays, default values, and description clarity for LLM argument generation.
- **Auth & Secret Boundary**: Verify credentials live in server env/keyring, never passed as LLM arguments or echoed in tool responses (OWASP AISVS C4.1 Key Storage & C9.1 Auth Isolation).
- **Error & Retry Contract**: Trace how 4xx validation errors, 429 rate limits, and 5xx timeouts return structured actionable messages to the model.
- **Side-Effect & Confirmation Gates**: Identify destructive/external-write tools (delete, send, merge, charge) and confirm dry-run or human approval hooks (OWASP AISVS C6.1 Permission Scoping).
- **OWASP AISVS Control Cross-Reference**: Map tool definitions against AISVS C6 (Agent & Tool Boundaries), C9 (Data Isolation), and C13 (Auditing & Traceability).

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

## Line-Level & Implementation Checks
- **Stdio stream hygiene**: In stdio MCP servers, check that no `console.log(...)` or `print(...)` writes to `stdout`; all diagnostics must target `stderr` (`console.error` / `sys.stderr`) to avoid corrupting JSON-RPC framing.
- **Path traversal & canonicalization**: On file-reading/writing tools, verify `path.resolve(baseDir, userPath)` (or `Path.resolve()`) is checked with `resolved.startsWith(baseDir + path.sep)` before opening any file descriptor.
- **Output byte/item caps**: Confirm list/search handlers slice results (`items.slice(0, limit)`) and truncate text payloads (`<= 25KB`) with a `truncated: true` / `nextCursor` field before returning.
- **Secret scrubbing in errors**: Inspect `catch (err)` / `except Exception` blocks to ensure raw `env`, `headers.authorization`, or stack traces containing tokens are never serialized into `content: [{ type: "text", text: ... }]`.
- **Idempotency & timeout bounds**: Check outbound `fetch` / `httpx` calls inside tool handlers set explicit `AbortSignal.timeout(...)` / `timeout=` and pass `Idempotency-Key` on mutating requests.

## Verification Commands
- `npx tsc --noEmit` / `mypy src/` — verifies tool handler argument/response types match JSON schemas.
- `pytest -q` / `npm test` — runs MCP tool contract, path-traversal, and truncation tests.
- `npx @modelcontextprotocol/inspector --cli node dist/index.js --method tools/list` — verifies live JSON-RPC tool discovery and schema validity.
## Learned Edge Cases
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- **MCP Resource Handler Allows Arbitrary File Read via URI Traversal**: Implementing an MCP `resources/read` handler that maps `file://` or custom URIs directly to filesystem reads without canonicalizing paths allows `../` traversal outside the intended workspace. Resolve real paths and enforce a strict root-directory prefix check.
- **MCP Server Returning Unpaginated List Results Truncates Catalog**: Implementing `tools/list` or `resources/list` in an MCP server without `nextCursor` pagination when exposing hundreds of items causes clients to hit payload limits or miss entries. Support cursor-based pagination on all list endpoints.
- **LLM Tool Calls Fail When Relying on Prompt-Only JSON Schema**: Asking an LLM in prose to return valid JSON without enabling constrained decoding (`response_format` / strict tool schemas) and validating with a runtime parser causes markdown-fence wrapping and missing required fields. Enforce strict schema mode and validate outputs before execution.
- **MCP Tool Handler Trusts Model Arguments Without Runtime Validation**: Assuming an LLM always obeys JSON Schema `enum`, `minimum`, or `maxLength` constraints in MCP tool calls allows out-of-range or wrong-type arguments to crash backend handlers. Validate every MCP tool argument at runtime with Zod or Pydantic before execution.
- Returning a JSON-RPC protocol error for a tool execution failure instead of a tool result with `isError: true` prevents the model from seeing actionable recovery text and can reset the client session; return `isError: true` with descriptive `content` for domain errors.
- **MCP Input Schema Allows Additional Properties**: Omitting `additionalProperties: false` on MCP tool `inputSchema` objects lets models pass misspelled or hallucinated optional keys that handlers silently ignore; set `additionalProperties: false` to reject unknown parameters at schema validation.
- Caching MCP tool manifests without a version or TTL refresh causes agents to call removed parameters after upstream server updates. Refresh tool definitions on session start or invalid-argument errors.
