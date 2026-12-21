# Candidate: Agent Skill Router Overlapping Trigger Keywords
Target: playbooks/technology/ai-and-prompts/agent-skills-and-routers.md
Rule: Describing multiple agent skills with vague overlapping keywords causes routers to dispatch requests to the wrong procedure. Define crisp mutually exclusive scope boundaries and explicit negative triggers.
Source Context: Agent skill catalog routing configuration
Evidence: Verification prompts invoke the authoring skill instead of the read-only audit skill.
