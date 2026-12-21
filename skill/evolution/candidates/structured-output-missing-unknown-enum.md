# Candidate: Structured Output Enum Missing Unknown Fallback
Target: playbooks/technology/ai-and-prompts/structured-outputs-and-guardrails.md
Rule: Restricting structured LLM classification fields to rigid enums with no other or unknown option forces models to hallucinate the nearest wrong label on novel inputs. Always include an explicit unknown fallback plus confidence or note field.
Source Context: Automated LLM classification schema design
Evidence: Out-of-scope support tickets are silently routed to billing because no other enum exists.
