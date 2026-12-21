# Candidate: Agent Skill Router Lacking Confidence Threshold
Target: playbooks/technology/ai-and-prompts/agent-skills-and-routers.md
Rule: Executing specialized workflows automatically on ambiguous low-confidence classifications wastes turns and modifies wrong targets. Add a confidence gate that asks one brief clarifying question when intent overlaps.
Source Context: Multi-skill agent routing pipeline
Evidence: Ambiguous request triggers a destructive cleanup skill instead of asking which folder to inspect.
