# Candidate: Agent Router Descriptions With Overlapping Trigger Verbs
Target: playbooks/technology/ai-and-prompts/agent-skills-and-routers.md
Rule: Writing multiple skill or tool router descriptions with generic overlapping trigger phrases causes nondeterministic misrouting where the wrong workflow executes for ambiguous prompts. Define mutually exclusive scope boundaries, include explicit negative non-trigger examples, and test routing accuracy with adversarial paraphrases.
Source Context: multi-skill agent routing table design
Evidence: Ambiguous user requests bounce between similar skills whenever router descriptions share broad action verbs without negative exclusions.
