# Candidate: JSON.parse silently rounds 64-bit integer IDs

Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Parsing JSON payloads containing 64-bit integer IDs above `Number.MAX_SAFE_INTEGER` (2^53 - 1) with `JSON.parse()` silently rounds trailing digits due to IEEE 754 double-precision floats. Serialize 64-bit IDs as JSON strings in the API contract or use a `BigInt`-aware parser.
Source Context: REST or webhook consumer handling 64-bit Snowflake or database IDs
Evidence: `JSON.parse('{"id":9007199254740993}').id` evaluates to `9007199254740992` in JavaScript runtimes.
