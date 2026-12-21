# Candidate: Agent Tool Routing Exposes Unscoped Delete Actions Without Confirmation
Target: playbooks/technology/ai-and-prompts/agent-skills-and-routers.md
Rule: Mark destructive or irreversible agent actions as requiring explicit human confirmation before execution and scope tool credentials strictly to minimum target resources. Autonomous delete calls amplify minor prompt misunderstandings into permanent data loss.
Source Context: Workspace assistant wired with unconfirmed bulk-cleanup permissions on shared folders
Evidence: An ambiguous cleanup phrasing nearly cleared archived reference directories; adding explicit dry-run previews and confirmation gates prevented destructive runs.
