# Candidate: Tool Schema Type Coercion Error
Target: playbooks/technology/ai-and-prompts/agent-skills-and-routers.md
Rule: Passing un-sanitized JSON schema string inputs directly from an LLM tool call into strongly-typed backend functions causes fatal type casting errors. Fix: Implement strict Pydantic or Zod runtime validation wrappers to parse and coerce LLM tool parameters before dispatching to internal service handlers.
Source Context: executing a function call to update user subscription parameters via an agent router.
Evidence: The agent tool dispatch crashes with TypeError: integer expected, got str because the LLM passed "100" as a string instead of an integer 100.
