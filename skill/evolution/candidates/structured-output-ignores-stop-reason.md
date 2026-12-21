# Candidate: Structured Output Parsers Accept Truncated JSON on Token Limit
Target: playbooks/technology/ai-and-prompts/structured-outputs-and-guardrails.md
Rule: Always inspect the provider stop_reason field before parsing structured LLM responses and retry or chunk when generation stops due to max_tokens. Truncated responses trigger silent partial extraction or brittle regex fallback crashes.
Source Context: Batch extraction job parsing JSON arrays without checking API finish-reason metadata
Evidence: Long input records hit the output token cap mid-object and crashed downstream ingestion; checking finish_reason and splitting oversized batches eliminated truncation failures.
