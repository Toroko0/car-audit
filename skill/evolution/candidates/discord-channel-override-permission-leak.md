# Candidate: Discord Role Sync Without Least-Privilege Channel Overrides
Target: playbooks/operations-and-logistics/community-and-moderation/discord-and-forum-architecture.md
Rule: Layering ad-hoc user or role permission overrides directly on individual channels in large community servers creates hidden access leaks that survive role revocations. Manage permissions strictly at the category level with explicit deny-by-default templates and audit overrides quarterly.
Source Context: large community chat server administration
Evidence: Former moderators retain write or view access to staff-only channels after role removal because stale per-channel user overrides take precedence.
