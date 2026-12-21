# Candidate: Agent Router Lacking Unknown-Intent Fallback
Target: playbooks/technology/ai-and-prompts/agent-skills-and-routers.md
Rule: Requiring a skill router to select a tool or playbook on every message misroutes harmless clarifications into heavy multi-step workflows. Provide an explicit direct-answer fallback route.
Source Context: Multi-skill agent routing classifier
Evidence: Simple greeting triggers an unrelated repository audit script due to missing fallback route.
