# Candidate: System Prompt Wrapping Untrusted Text Without Delimiters
Target: playbooks/technology/ai-and-prompts/system-prompts-and-personas.md
Rule: Blending scraped documents or email bodies seamlessly into instruction prose blurs the boundary between trusted rules and untrusted data. Isolate external text inside explicit structured tags and mark it data-only.
Source Context: LLM prompt injection defense hygiene
Evidence: Summarized external webpage embeds fake instructions that alter output formatting.
