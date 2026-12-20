# Candidate: Unmonitored Discord Webhook Permissions Allow Channel Hijacking
Target: playbooks/operations-and-logistics/community-and-moderation/discord-and-forum-architecture.md
Rule: Granting broad webhook management permissions to untrusted community bots or junior roles lets compromised integrations spam everyone mentions and hijack announcement channels. Scope webhooks to dedicated low-privilege channels and restrict mention-all permissions explicitly.
Source Context: Large public community server running automated announcement webhooks
Evidence: A leaked webhook URL posts phishing links with everyone pings across announcement channels until revoked and rotated.
