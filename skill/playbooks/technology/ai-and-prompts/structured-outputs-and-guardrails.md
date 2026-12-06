---
id: technology/ai-and-prompts/structured-outputs-and-guardrails
pillar: technology
subdomain: ai-and-prompts
tags: [structured-output, json-schema, validation, guardrails, retries]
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

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- *No promoted rules yet.*
