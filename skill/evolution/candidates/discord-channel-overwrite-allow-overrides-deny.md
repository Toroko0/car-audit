# Candidate: Channel Role Allows Override Role Denies in Discord Permissions
Target: playbooks/operations-and-logistics/community-and-moderation/discord-and-forum-architecture.md
Rule: Audit channel permission overwrites knowing that combined role allows always override combined role denies (and member allows override both); use a single authoritative base deny on `@everyone` and grant access cleanly rather than stacking conflicting role denies.
Source Context: Private staff or muted-role channel configuration on a community server
Evidence: Users holding both a restricted role (explicit channel deny) and a general member role (explicit channel allow) retain access because role allows are evaluated after role denies.
