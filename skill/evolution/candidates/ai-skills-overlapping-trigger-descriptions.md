# Candidate: Overlapping Skill Descriptions Causing Router Misfires
Target: playbooks/technology/ai-and-prompts/agent-skills-and-routers.md
Rule: Writing broad, overlapping trigger descriptions across multiple agent skills causes semantic routers to load the wrong skill or trigger conflicting instructions. Define mutually exclusive trigger scopes and explicit negative boundaries in skill metadata.
Source Context: Multi-skill agent routing
Evidence: Similar generic keywords in two skill descriptions cause non-deterministic skill selection on user prompts
