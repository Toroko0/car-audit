# Candidate: Structured Output Truncated Stop Sequence
Target: playbooks/technology/ai-and-prompts/structured-outputs-and-guardrails.md
Rule: Constraining max output tokens too tightly truncates structured JSON mid-object and causes silent downstream parse failures. Check finish_reason equals stop before parsing structured payloads.
Source Context: Automated JSON extraction pipeline
Evidence: Long multi-item responses fail schema validation due to missing closing brackets.
