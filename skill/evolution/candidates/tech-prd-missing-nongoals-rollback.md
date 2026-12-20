# Candidate: Technical PRD Missing Explicit Non-Goals and Rollback Criteria
Target: playbooks/technology/ai-and-prompts/prds-and-technical-specs.md
Rule: Drafting technical specifications that list desired capabilities without explicit non-goals, failure states, and rollback triggers invites silent scope creep and ambiguous launch sign-off. Include a dedicated out-of-scope section, degraded-mode behavior, and measurable go-or-no-go launch gates in every spec.
Source Context: engineering product specification review
Evidence: Implementation PRs expand past target milestones whenever spec boundaries omit explicit out-of-scope exclusions.
