---
id: technology/ai-and-prompts/structured-outputs-and-guardrails
pillar: technology
subdomain: ai-and-prompts
tags: [structured-output, json-schema, validation, guardrails, retries]
file_types: ["*.js", "*.json", "*.schema.json"]
---
# Domain Playbook: Structured Outputs and Guardrails

*Covers: JSON Schema / Pydantic / Zod contracts, grammar-constrained decoding, semantic validators, retry repair loops, and fallback states.*

## Map
- **Schema Strictness & Dialect**: Inspect `additionalProperties: false`, `required` coverage, nullable vs optional fields, and provider grammar support limits.
- **Syntactic vs Semantic Layer**: Distinguish schema-valid JSON from domain-valid invariants (cross-field sums, date ordering, enum consistency).
- **Escape & Abstention Hatch**: Verify schema includes explicit `status: "insufficient_data"` or `unknown` enum so model is never forced to hallucinate.
- **Repair & Retry Loop**: Trace validation failure handling—error feedback injection, max retries, temperature drop, and dead-letter fallback.
- **Streaming & Partial Parsing**: Check how UI/consumers handle incomplete JSON chunks or markdown fence wrappers (`` ```json ``).

## Simulate
- **Provider Subset Compatibility Check**: Audit schema for unsupported constructs (`oneOf`, recursive `$ref`, regex lookaheads, `minLength` > supported depth); verify 100% compatibility with target API.
- **Forced-Hallucination Stress Test**: Feed incomplete input missing a required schema field (e.g., `invoice_total`); if schema lacks `null` or `confidence: "missing"`, model will fabricate a number.
- **Cross-Field Invariant Check**: Test `start_date > end_date`, line items sum != `total`, or negative quantities; confirm deterministic code validator catches what JSON Schema alone misses.
- **Retry Budget Math**: Verify `max_retries <= 2` with error diff fed back; calculate worst-case latency = `(1 + max_retries) * p95_call_ms`.
- **Adversarial String Escaping**: Inject quotes, newlines, backslashes, and emojis inside extracted text fields; parser must survive without truncation or syntax errors.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
|---|---|---|
| No "unknown" escape field | Required non-null field when source text lacks data | Model fabricates plausible-looking values with 100% schema pass |
| Free-text reasoning omitted | Strict schema forces immediate classification field first | Accuracy drops on complex reasoning vs `reasoning` field before `label` |
| Unbounded array generation | `items: array` with no `maxItems` on noisy input | Model enters repetition loop until `max_tokens` truncates JSON |
| Deeply nested/recursive schema | > 4 nesting levels or self-referential `$ref` | Provider grammar compiler rejects request at runtime with HTTP 400 |
| Naive `JSON.parse` on chat | Model wraps output in prose or markdown code fences | Production parser crashes even though payload content is valid |
| Blind retry without diff | Retrying failed generation with identical prompt & temp | Repeats exact same validation error 3x, wasting cost and latency |

## Edge Cases
- **Reasoning-before-verdict ordering**: In autoregressive generation, placing `verdict` before `evidence` prevents chain-of-thought from informing the classification.
- **Token truncation mid-string**: `finish_reason === "length"` yields invalid JSON; must detect truncation before attempting repair.
- **Unicode / precision loss**: Large 64-bit integer IDs parsed as JS `number` lose precision; represent IDs as `string` in JSON contracts.
- **Enum case / whitespace drift**: Unconstrained mode outputs `"High "` or `"high"` vs `"HIGH"`; normalize or enforce strict enum grammar.

## Personas
- **Strict API Compiler**: Rejects any schema using unsupported JSON Schema keywords (`patternProperties`, `allOf` conflicts) at deployment time.
- **Hallucinating Filler**: Fills every required field with plausible guesses (`"N/A"`, `0`, `"2026-01-01"`) whenever source data is absent.
- **Verbose Wrapper**: Prepends `"Here is the JSON:"` unless constrained decoding or strict stop/parse stripping is active.
- **Downstream Consumer**: Assumes `items.sum === total` and `end >= start` because JSON parsing succeeded.

## Line-Level & Implementation Checks
- **Strict schema enforcement**: Verify JSON schemas set `additionalProperties: false` (or Pydantic `extra="forbid"`, Zod `.strict()`) and avoid unsupported grammar keywords (`oneOf`, recursive `$ref`, regex lookaheads).
- **Truncation detection before parse**: Check response handlers inspect `finish_reason == "length"` (or `stop_reason == "max_tokens"`) *before* calling `json.loads()` / `JSON.parse()` so truncated output triggers recovery rather than a raw syntax crash.
- **Semantic cross-field validators**: Verify Pydantic `@model_validator` / Zod `.superRefine()` checks date ordering (`end >= start`), line-item sums, and explicit `unknown`/`insufficient_data` escape enums.
- **Safe fence stripping & bounded repair**: Confirm markdown fence extraction only strips outer ```` ```json ```` wrappers and retry loops cap `attempt <= 2` while passing the exact validation error diff back to the model.
- **64-bit ID & decimal precision**: Check large IDs and monetary amounts in schemas use `string` or integer minor units rather than JS `number` (`MAX_SAFE_INTEGER` overflow).

## Verification Commands
- `pytest -q tests/schemas/` / `npm test` — tests valid, truncated, missing-data, and cross-field-invalid payloads against validators.
- `python3 -c "import json, glob; [json.load(open(f)) for f in glob.glob('**/*.schema.json', recursive=True)]"` — validates JSON Schema syntax.
- `npx tsc --noEmit` / `mypy src/` — verifies static type alignment between schemas and consumers.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Structured Output Additional Properties Schema Leak**: Defining JSON schema for LLM structured output response format without additionalProperties false allows model to inject arbitrary unvalidated fields. Explicitly set additionalProperties false in root schema definitions.
- **JSON Schema additionalProperties Ignored in Strict Mode**: Explicitly set "additionalProperties": false in JSON Schema to prevent the LLM from hallucinating extra fields in structured outputs.
- **Missing JSON Schema Descriptions Cause Field Hallucination**: Include detailed description fields for every property in the JSON schema to guide the LLM's mapping logic.
- **LLM JSON Schema Pattern RegEx ECMAScript Incompatibility**: When passing regex patterns in LLM structured output JSON schemas, non-ECMAScript regex syntax triggers silent engine schema compilation failure or fallback; validate all JSON schema pattern strings against standard ECMAScript regex syntax.
- **LLM Wraps Raw JSON in Markdown Fences**: Strip markdown fences from the LLM response before parsing it as JSON.
- **Strict Type Validation Fails on LLM Float Coercion**: Use generous type hints in Pydantic models when accepting numerical IDs from LLMs to prevent coercion errors.
- **Structured Output Pydantic Optional Default Mismatch**: Defining Pydantic fields with `= None` defaults omits them from generated JSON Schema `required` arrays, failing strict-mode grammar compilers; keep all fields required with nullable types and normalize defaults in application code.
- **Structured Output Strict Mode Requires All Fields in Required**: In provider `strict: true` structured output mode, omitting any `properties` key from the `required` array causes HTTP 400 schema rejection; list every property in `required` and model optionality via nullable union types.
- **Structured Output Unhandled Refusal Field**: When a model refuses a request under `strict: true` structured outputs, providers return `refusal` with `content: null`, causing unconditional `JSON.parse(content)` calls to crash; check `message.refusal` before parsing `message.content`.
- **Structured Output Prompt Relying on Prose JSON Instructions**: When an LLM pipeline requests JSON via prompt prose alone without schema-constrained decoding or parser validation, markdown fences and trailing commas break downstream callers; enforce strict JSON schema mode and validate before use.
- When defining JSON schemas for strict structured-output generation, explicitly set additionalProperties to false on every object node. Without it, models insert plausible extra fields that silently pass loose parsers or crash strict downstream deserializers.
- Restricting a classification schema to a closed enum list with no explicit unknown or other bucket forces models to shoehorn out-of-distribution inputs into wrong categories or fail validation retries repeatedly. Always include an explicit fallback label such as unknown alongside a brief reason field.
- Mixed-case JSON Schema enums cause models to normalize values to lowercase during sampling, breaking strict downstream deserializers; enforce canonical lowercase snake_case enums in the schema and validate enum membership case-sensitively before persisting.
- Adding a new enum member to an LLM structured output schema without updating downstream switch statements or fallback branches crashes consumers or silently drops new classifications. Keep schema enums versioned alongside consumer exhaustive checks and route unknown values to a monitored fallback.
- Always inspect the provider stop_reason field before parsing structured LLM responses and retry or chunk when generation stops due to max_tokens. Truncated responses trigger silent partial extraction or brittle regex fallback crashes.
- Restricting structured LLM classification fields to rigid enums with no other or unknown option forces models to hallucinate the nearest wrong label on novel inputs. Always include an explicit unknown fallback plus confidence or note field.
- Marking optional JSON schema fields without explicitly allowing null causes strict decoders to reject models that emit null for missing facts instead of omitting keys; define nullable unions clearly and strip null placeholders before validation.
- Defining core extraction fields as optional in a JSON schema lets models omit uncertain keys completely instead of returning explicit null values, hiding missing data from downstream parsers. Mark core fields as required with nullable union types so absence is explicitly represented and auditable.
- Validate semantic business constraints such as valid date ordering, positive currency amounts, and referential ID existence after JSON schema parsing succeeds. Schema-valid LLM outputs can still carry logically impossible field combinations.
- Constraining max output tokens too tightly truncates structured JSON mid-object and causes silent downstream parse failures. Check finish_reason equals stop before parsing structured payloads.
- Re-sending malformed JSON outputs back to the model in unbounded self-repair loops burns API budget whenever schemas are underspecified. Cap repair attempts at two retries before returning explicit errors.
- Renaming required structured JSON output fields without versioning the contract silently breaks consumers running older parser code. Keep additive backward-compatible fields or version schema identifiers explicitly.

- When `strict: true` JSON Schema decoding is enabled, set `additionalProperties: false` on every object, list every property in `required` (using nullable unions for optional fields), and explicitly branch on `refusal` before parsing output JSON.
- Returning 64-bit integer identifiers or high-precision amounts as raw JSON numbers causes silent rounding past 2^53 minus 1 in JavaScript consumers. Serialize identifiers and exact decimals as JSON strings in structured output schemas.
- Permissive validator defaults coerce numeric strings or null flags into zero and false without raising an error. Enable strict schema validation with explicit rejection and bounded retry on type mismatches.
- Passing an unconstrained enum with over twenty fine-grained labels triggers near-synonym misrouting and silent tail-class abandonment. Group choices into a two-stage coarse category then sub-category schema capped at ten items per level and log fallback rates.
