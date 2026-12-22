# Candidate: System Prompt Override Order Collision
Target: playbooks/technology/ai-and-prompts/system-prompts-and-personas.md
Rule: Concatenating organization policy, persona tone, and task rules without explicit precedence headers lets later style instructions silently override earlier constraints; declare a numbered priority hierarchy and put non-negotiable rules last.
Source Context: Multi-tenant assistant prompt assembly pipeline
Evidence: A later friendly-persona instruction to omit disclaimers suppressed a prior policy rule requiring uncertainty warnings during automated prompt regression tests.
