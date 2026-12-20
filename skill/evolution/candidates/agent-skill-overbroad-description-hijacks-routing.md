# Candidate: Agent Skill Description Over-Broad Keywords Hijack Unrelated Tasks
Target: playbooks/technology/ai-and-prompts/agent-skills-and-routers.md
Rule: Writing vague, catch-all verbs in a skill description triggers false-positive routing on unrelated user requests and wastes context loading irrelevant playbooks. Include explicit negative scope statements describing when not to activate the skill alongside crisp trigger keywords.
Source Context: Multi-skill agent router configuration and skill catalog maintenance
Evidence: A generic documentation skill claiming to help with any text causes it to override specialized legal and contract review skills on ambiguous prompts.
