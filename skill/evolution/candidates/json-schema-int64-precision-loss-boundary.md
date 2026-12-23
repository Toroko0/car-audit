# Candidate: JSON Integer Precision Loss Above IEEE 754 Limit

Target: playbooks/technology/ai-and-prompts/structured-outputs-and-guardrails.md
Rule: Returning 64-bit integer identifiers or high-precision amounts as raw JSON numbers causes silent rounding past 2^53 minus 1 in JavaScript consumers. Serialize identifiers and exact decimals as JSON strings in structured output schemas.
Source Context: Structured output schema design for distributed API clients
Evidence: RFC 7493 Section 2.2 specifies that interoperable JSON numbers should stay within the IEEE 754 double-precision safe integer range of minus 2^53 plus 1 to 2^53 minus 1.
