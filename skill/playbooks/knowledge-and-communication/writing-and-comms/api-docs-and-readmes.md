---
id: knowledge-and-communication/writing-and-comms/api-docs-and-readmes
pillar: knowledge-and-communication
subdomain: writing-and-comms
tags: [documentation, api-reference, readme, quickstart, developer-experience]
file_types: ["*.mdx", "openapi.*", "swagger.*"]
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

## Line-Level & Implementation Checks
- **Curl & SDK Snippet Flag Parity**: Cross-check every CLI flag, endpoint path, HTTP method, query param, and JSON field in `*.md` / `*.mdx` code blocks against `openapi.*` / `swagger.*` or actual CLI `--help` output.
- **Placeholder & Secret Hygiene**: Verify all auth headers and URLs use explicit `<API_KEY>` / `<ACCESS_TOKEN>` / `https://api.example.com/v1` placeholders—never realistic key prefixes (`sk_live_`, `ghp_`) or internal staging hostnames.
- **Broken Internal & External Links**: Check every relative file link (`./docs/...`), anchor (`#rate-limits`), and external reference URL for `404`s or stale section slugs.
- **Runnable Quickstart Completeness**: Inspect every Quickstart code block for missing `import` statements, unescaped shell quotes, undefined env vars, or omitted expected output.
- **Error & Pagination Contract Coverage**: Verify list endpoints document `limit`/`cursor` parameters and error tables include exact HTTP status codes (`400`, `401`, `403`, `404`, `422`, `429`, `5xx`) with retry/backoff guidance.

## Verification Commands
- `spectral lint openapi.* swagger.*` — lints OpenAPI/Swagger specs for schema, auth, and response-code completeness.
- `lychee --no-progress *.md *.mdx` — checks all internal anchors, relative file paths, and external URLs for broken links.
- `markdownlint *.md *.mdx` — validates Markdown syntax, fenced code block languages, and heading hierarchy.
- `rg -n "(sk_live_|ghp_|AKIA|localhost:[0-9]+|TODO|FIXME)" *.md *.mdx 2>/dev/null || true` — catches leaked token prefixes, unreplaced local URLs, and draft markers.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **API READMEs Showing Requests Without Error Response Payloads**: Documenting only happy-path HTTP 200 examples forces integrators to guess failure schemas, retryability, and rate-limit headers by provoking errors in staging. Pair every endpoint reference with representative 4xx and 5xx error bodies, idempotency guidance, and runnable minimal curl examples.
- **API Docs Search Index Stemming Acronym Precision Loss**: When indexing technical documentation with aggressive stemming algorithms, short technical acronyms are stemmed into common words, degrading search relevance; apply custom stop-word and non-stemmed token protection rules for domain-specific acronyms.
- **API Quickstart Guides Skipping Authentication Prerequisite Steps**: Showing endpoint request snippets that assume pre-configured environment variables or API keys without documenting where to generate credentials stalls first-time developers before their first 200 response. Link directly to token setup, required scopes, and rate-limit defaults at the top of every quickstart.
- **API Reference Omitting Error Payloads and Rate Limits**: When API documentation shows only 200 OK happy-path examples without enumerating 4xx/5xx error schemas, retryable flags, and rate-limit headers, integrators mis-handle failures in production; document concrete error payloads and backoff headers per endpoint.
- **Repository README Lacking Prerequisites and Quickstart**: When a README explains architecture philosophy for paragraphs without listing exact runtime prerequisites, install commands, and a 30-second runnable hello-world example, new users bounce before trying the tool; place Prerequisites and Quickstart near the top.
- **Technical READMEs Missing Supported Runtime Version Matrix**: Publishing library installation guides without listing minimum supported language, OS, or dependency versions causes first-time users to hit cryptic syntax errors on older runtimes. Place an explicit compatibility matrix near the top of every README and test setup steps in CI.
- **Markdown Parser Nested Quote Overflow**: Enforce recursion limits on nested blockquote and list rendering in markdown documentation parsers to prevent stack overflow.
- **API Documentation Outdated Code Example Breakdown**: Publishing API documentation code samples using deprecated SDK versions causes developer integration errors. Automate API sample code testing against current SDK releases in CI pipelines.
- **API Documentation Omitting Error Codes and Retryability**: Documenting only 200 OK happy-path examples in API references without enumerating domain error codes and retryability forces clients to guess failure handling. Document every error status, machine-readable code, and whether the request is safe to retry.
- **Open Source README Unstated Environment Dependency Failure**: Writing project README quick-start guides without listing required runtime versions leads to setup failures. Specify exact language runtime versions and system dependencies in README prerequisites.
- Combining step-by-step beginner tutorials, architectural explanations, and exhaustive parameter tables inside one giant scrolling page forces every reader to hunt past irrelevant sections. Separate docs cleanly into tutorials, how-to guides, reference tables, and conceptual explanations with cross-links.
- Using unescaped angle brackets (< or >) outside of fenced code blocks in MDX (Markdown + JSX) documentation causes the parser to interpret them as malformed React components. Fix: Always escape raw angle brackets as &lt; and &gt; or strictly enclose them within backticks.
- Issuing corporate crisis communications using passive voice evasions (like 'mistakes were made') destroys brand trust and escalates public outrage. Fix: Use active voice with clear accountability statements (e.g., 'We failed to verify the data') and outline immediate corrective actions.
- Using deeply nested, internal domain-specific acronyms (e.g., 'Fixed the B-Tree compaction in the L2 DAG') in public-facing release notes alienates the user base. Fix: Require all public release notes to translate internal architectural fixes into end-user value statements (e.g., 'Improved data loading speed').
- Attempting to censor or suppress minor negative online reviews via legal cease-and-desist threats triggers the Streisand Effect, amplifying viral negative publicity. Fix: Respond constructively to public criticism with transparent facts rather than threatening legal censorship.
- Updating source English strings in a repository without enforcing a synchronous block on deployment until the localization (i18n) platform returns all translations causes UI key drift. Fix: Implement a pre-deploy CI/CD check that requires 100% key parity across all supported Tier 1 languages.
- Distributing embargoed press releases to external journalists without signed non-disclosure agreements or verified release timers leads to premature coverage leaks. Fix: Use secure embargo distribution platforms with individualized access tokens and explicit time-zone locked release agreements.
- Documenting endpoint schemas while omitting concrete HTTP 429 retry-after backoff examples leads integrators to hammer APIs with tight retry loops; include a short runnable backoff snippet inside the quickstart docs.
- Burying removed parameters or changed response types inside ordinary release notes triggers unexpected production errors for upgrading clients. Isolate breaking changes prominently at the top with exact migration steps.
- Publishing error reference tables that only restate status code names leaves developers guessing whether to retry, refresh tokens, or fix inputs. Add one concrete cause and fix beside every error code.
- Publishing REST reference pages containing only 200 OK happy-path payloads leaves integrators guessing how to handle rate limits, expired tokens, and validation failures cleanly. Document structured error schemas and retryable versus terminal status codes on every endpoint page.
- Documenting endpoint paths without showing an exact working authorization header example stalls developer onboarding at first 401 errors. Include one complete runnable curl snippet with placeholder token prefix.
- When endpoint docs assume developers already know auth conventions, first-time callers stall on 401 errors; include a complete copyable request showing the exact authentication header on quickstart pages.
- Documenting only happy-path 200 JSON responses leaves integrators guessing how expired tokens, rate-limit headers, and validation payloads look in production. Include one complete runnable curl quickstart alongside realistic 400, 401, and 429 error response bodies and retry guidance.
- Document exact rate-limit windows, returned throttle headers, and recommended exponential backoff handling inside public API references. Unspecified limits force integrators to discover 429 ceilings during production bursts.
- Pair every quickstart API call in documentation with an exact auth header example, expected JSON response, and the top two common error codes with fixes. Happy-path snippets alone leave developers debugging 401 and schema errors blindly.
- When authoring command examples inside rich-text editors, auto-converted curly quotes or em-dashes break terminal copy-paste silently; write code blocks inside plain fenced markdown and verify pasted execution.
- Leaving defunct build or coverage status badges at the top of repository READMEs tricks evaluators into thinking projects are abandoned or broken. Remove or update stale badges whenever CI migrates.
- Open library READMEs with a complete, self-contained five-to-ten-line quickstart that runs immediately after install with zero hidden config files. Scattered multi-page fragments force new developers to hunt across source tests just to run hello world.
- Listing only git clone and npm start without documenting required runtime versions, environment variables, or external database services breaks fresh contributor onboarding within minutes. Add a concise prerequisites list and a single verified quickstart command block tested in a clean container.
- When installation guides skip explicit minimum runtime or OS versions, beginners hit cryptic build errors on older local machines; place supported version badges and prerequisites right above the first install command.
- Writing installation steps without stating minimum runtime and OS prerequisites leaves newcomers hitting cryptic syntax errors on older machines; list exact supported runtime versions and one verify command right above setup steps.
- Starting quickstart guides at the install command without listing supported runtime versions and required env vars breaks onboarding on clean machines. Declare exact prerequisites before the first shell snippet.
- Documenting install-and-run commands in a README without enumerating mandatory environment variables or providing a sample env file makes first-run setup fail immediately with cryptic missing-config exceptions. Ship a documented example env template and link it directly inside the quickstart section.
- Test documented README curl and SDK quickstart examples automatically against staging inside continuous integration pipelines. Unchecked prose snippets silently rot as endpoints evolve.
- When copy-paste quickstart examples are edited manually without automated checks, renamed flags silently break new users; validate documentation snippets in CI or execute them during release verification.

