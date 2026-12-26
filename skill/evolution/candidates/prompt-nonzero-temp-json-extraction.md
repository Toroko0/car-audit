# Candidate: Non-Zero Temperature Used for Strict Extraction
Target: playbooks/technology/ai-and-prompts/structured-outputs-and-guardrails.md
Rule: When extracting structured fields from invoices or forms with default sampling temperature, occasional randomness invents keys or alters numbers; set temperature to zero and validate outputs against a strict schema.
Source Context: Document ingestion pipeline showing sporadic non-reproducible parsing errors on identical inputs
Evidence: Setting temperature to zero made extraction deterministic and eliminated stray key generation.
