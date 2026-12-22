# Candidate: Agent Router Ambiguous Intent Fallback
Target: playbooks/technology/ai-and-prompts/agent-skills-and-routers.md
Rule: Forcing a skill router to always pick the highest-scoring domain even when confidence scores are low or tied causes silent misrouting into unrelated playbooks; enforce a minimum confidence gap and route ambiguous queries to a clarifying question or fallback.
Source Context: Multi-skill agent classification router
Evidence: Underspecified user requests with overlapping keywords routed arbitrarily to the wrong specialist prompt instead of asking one clarifying question.
