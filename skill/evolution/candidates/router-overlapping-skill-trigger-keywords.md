# Candidate: Overlapping Skill Trigger Phrases Cause Nondeterministic Routing
Target: playbooks/technology/ai-and-prompts/agent-skills-and-routers.md
Rule: When two agent skills share broad trigger verbs without negative scope exclusions, routers intermittently dispatch requests to the wrong procedure. Define mutually exclusive boundary phrases and explicit do-not-use exclusions in each skill description.
Source Context: Multi-skill assistant workspace where audit and creation workflows shared generic action words
Evidence: Prompts asking to verify existing pull requests were occasionally routed to the PR creation skill until explicit negative trigger boundaries were added to both skill descriptions.
