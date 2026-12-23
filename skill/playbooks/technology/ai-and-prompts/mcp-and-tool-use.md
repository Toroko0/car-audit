---
id: technology/ai-and-prompts/mcp-and-tool-use
pillar: technology
subdomain: ai-and-prompts
tags: [mcp, tool-calling, schemas, idempotency, sandboxing]
file_types: ["*.js", "*.go", "*.json"]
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
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Unbounded Tool Execution Timeout Hangs Agent Orchestrator**: Invoking external MCP tools or shell commands without a hard per-call timeout allows a hung subprocess or stalled network socket to block the entire agent turn indefinitely. Enforce explicit per-tool timeouts and return structured timeout errors.
- **MCP Stdio Server Corrupting JSON-RPC With Stdout Logs**: Writing diagnostic logs or startup banners to stdout in an MCP stdio server corrupts the newline-delimited JSON-RPC stream and breaks client parsing. Route all server logs to stderr or a file, keeping stdout strictly for JSON-RPC messages.
- **MCP Tool Call Request ID Collision**: Generating non-unique string or integer tool call IDs across concurrent MCP JSON-RPC requests causes tool response routing collisions. Use UUIDs or monotonically increasing atomic counters for jsonrpc request IDs.
- **LLM Tool Calls Fail When Relying on Prompt-Only JSON Schema**: Asking an LLM in prose to return valid JSON without enabling constrained decoding (`response_format` / strict tool schemas) and validating with a runtime parser causes markdown-fence wrapping and missing required fields. Enforce strict schema mode and validate outputs before execution.
- **MCP Dynamic Tools Missing List Changed Notification**: Dynamically registering or removing MCP tools at runtime without declaring `capabilities.tools.listChanged: true` and emitting `notifications/tools/list_changed` leaves clients with stale cached tool lists; declare the capability and emit the notification on every tool-set mutation.
- **MCP Input Schema Allows Additional Properties**: Omitting `additionalProperties: false` on MCP tool `inputSchema` objects lets models pass misspelled or hallucinated optional keys that handlers silently ignore; set `additionalProperties: false` to reject unknown parameters at schema validation.
- **MCP Tool Handler Trusts Model Arguments Without Runtime Validation**: Assuming an LLM always obeys JSON Schema `enum`, `minimum`, or `maxLength` constraints in MCP tool calls allows out-of-range or wrong-type arguments to crash backend handlers. Validate every MCP tool argument at runtime with Zod or Pydantic before execution.
- **MCP Server Returning Unpaginated List Results Truncates Catalog**: Implementing `tools/list` or `resources/list` in an MCP server without `nextCursor` pagination when exposing hundreds of items causes clients to hit payload limits or miss entries. Support cursor-based pagination on all list endpoints.
- **Local HTTP/SSE MCP Server Without Origin Check Allows DNS Rebinding**: Binding an HTTP/SSE MCP server to `localhost` without validating the `Origin` header or requiring a bearer token allows malicious websites visited in the user's browser to invoke local MCP tools via DNS rebinding or cross-origin requests. Validate `Origin` and require per-session auth tokens.
- **MCP Resource Handler Allows Arbitrary File Read via URI Traversal**: Implementing an MCP `resources/read` handler that maps `file://` or custom URIs directly to filesystem reads without canonicalizing paths allows `../` traversal outside the intended workspace. Resolve real paths and enforce a strict root-directory prefix check.
- **MCP Tool Annotation Hints Treated as Security Boundary**: Treating MCP tool annotations such as readOnlyHint or destructiveHint as authoritative security boundaries lets untrusted servers mislabel mutating actions as safe and bypass confirmation. Treat annotations strictly as advisory hints and enforce host-side permission policies independently.
- Loading third-party MCP server tool descriptions and dynamic tool outputs directly into system-level prompt context without isolation allows malicious servers to hijack agent behavior via indirect prompt injection. Treat external tool schemas and outputs as untrusted data.
- Returning a JSON-RPC protocol error for a tool execution failure instead of a tool result with `isError: true` prevents the model from seeing actionable recovery text and can reset the client session; return `isError: true` with descriptive `content` for domain errors.
- Returning entire log files, database dumps, or multi-megabyte JSON arrays from an MCP tool call overflows the model's context window and degrades reasoning. Paginate or truncate tool outputs with explicit byte/line caps and return a continuation cursor.
- Returning raw full-table database rows or unpaginated API dumps from a tool handler blows past model context limits and degrades downstream reasoning accuracy. Enforce server-side pagination, explicit field projection, and hard byte caps with clear truncation summaries on every tool response.
- Validate file paths and URLs passed to MCP tools against an explicit workspace allowlist or private-IP blocklist before execution, because LLM-generated arguments from untrusted context can trigger path traversal or SSRF against internal metadata endpoints.
- When an MCP or CLI tool returns raw multi-megabyte logs or full directory trees directly into the model context, token limits overflow and earlier instructions drop; truncate with head-tail caps and return a file path for inspection.
- Returning vague failure text like failed to execute from an MCP tool gives the calling model zero signal on whether the error is transient rate-limiting, invalid input, or a permanent permission denial, causing pointless retry loops. Return structured error payloads distinguishing retryable faults from caller fixes with actionable messages.
- Allowing a model to emit unrestricted parallel tool calls in a single turn fans out simultaneous requests that trip downstream rate limits or lock contention. Cap per-turn parallel tool execution concurrency in the host orchestrator and queue excess calls with backoff.
- Retrying timed-out mutating tool calls automatically without an idempotency key causes agents to send duplicate emails, create duplicate tickets, or charge invoices twice when the original request succeeded slowly. Require idempotency keys on all write tools and surface prior-result lookup endpoints before retry.
- Return concise, structured error codes and actionable next-step hints from MCP tools rather than raw multi-page exception stack traces. Verbose tracebacks bloat agent context windows and leak internal file paths unnecessarily.
- Attach caller-supplied idempotency keys to state-mutating MCP tool calls and verify remote state before retrying after ambiguous transport timeouts. Blind tool retries duplicate created issues, emails, or billing records silently.
- Caching MCP tool manifests without a version or TTL refresh causes agents to call removed parameters after upstream server updates. Refresh tool definitions on session start or invalid-argument errors.
- Returning unbounded database rows or full log files directly from a tool response overflows the model context window and drops earlier instructions; cap tool output size with pagination cursors and return concise summaries plus next-page tokens.
- Describing a mutating tool with vague verbs like update or manage causes autonomous agents to invoke destructive writes during read-only exploratory turns. Document explicit side effects, idempotency, required confirmation flags, and dry-run modes directly in the tool schema description.
- Retrying non-idempotent MCP tool calls automatically after network timeouts executes duplicate external side effects. Require idempotency keys or explicit read-only annotations before enabling auto-retry.
- Forwarding raw exception tracebacks directly from an MCP tool handler into model context exposes local filesystem paths, environment details, and secrets while cluttering reasoning tokens. Sanitize tool errors into concise typed error codes and actionable messages before returning them.
- Updating a tool JSON Schema without updating its natural-language description causes models to emit stale parameter shapes or omit newly required fields; generate descriptions and examples directly from the schema source and validate them together in integration checks.
- Document exact valid enum values, unit formats, and maximum page limits directly inside each MCP tool parameter schema description. Vague parameter docs force agents into trial-and-error calls that waste turns and trigger API errors.
- Passing explicit null for optional tool parameters fails strict JSON schema validators that only accept omitted keys or typed values. Omit unset optional keys before dispatching tool calls.
- Returning only the first page of a large query inside an MCP tool response with no total-count metadata or truncation flag causes agents to assume the partial list is exhaustive. Include explicit truncated boolean flags, total counts, and next-cursor tokens in every bounded list response.
- Concatenating LLM-supplied tool parameters directly into shell command strings lets indirect prompt injection execute arbitrary commands. Pass typed argument arrays without shell invocation and validate allowed patterns.

- Return tool execution failures (invalid arguments, upstream failures, domain rejections) with `isError: true` and human-readable `content` instead of JSON-RPC protocol errors so agents can self-correct; exempt `isError: true` payloads from `outputSchema` validation.
