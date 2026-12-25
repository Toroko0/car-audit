# Candidate: Enum cardinality collapse above twenty choices

Target: playbooks/technology/ai-and-prompts/structured-outputs-and-guardrails.md
Rule: Passing an unconstrained enum with over twenty fine-grained labels triggers near-synonym misrouting and silent tail-class abandonment. Group choices into a two-stage coarse category then sub-category schema capped at ten items per level and log fallback rates.
Source Context: Production document extraction pipelines using constrained decoding for classification
Evidence: Structured output grammar evaluation shows accuracy drops sharply when flat enum lists exceed twenty overlapping categories; hierarchical schemas preserve constrained decoding reliability.
