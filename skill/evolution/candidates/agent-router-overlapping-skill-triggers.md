# Candidate: Overloaded Agent Skill Routers Misroute Ambiguous User Requests
Target: playbooks/technology/ai-and-prompts/agent-skills-and-routers.md
Rule: Stuffing dozens of overlapping skill descriptions with vague triggers into one router prompt confuses model selection and invokes the wrong specialist workflow. Write mutually exclusive trigger boundaries with concise negative examples stating when each skill must not be selected.
Source Context: autonomous agent skill routing
Evidence: Adding explicit exclusion clauses to competing router descriptions sharply reduced misrouted tool invocations on borderline prompts.
