# Candidate: Chat Bot Responding to Its Own Posted Messages
Target: playbooks/technology/software/backend/bots-and-automation.md
Rule: When automation bots listen to generic message events without ignoring their own bot ID, every outbound reply re-triggers the webhook in an endless loop; filter out self-authored and bot-typed events first.
Source Context: Team chat integration flooding a channel with duplicate automated reminders after deployment
Evidence: Guarding event handlers against bot sender IDs ended runaway message loops instantly.