# Candidate: Automation Bots Triggering Infinite Reply Loops on Self-Messages
Target: playbooks/technology/software/backend/bots-and-automation.md
Rule: Subscribing chat or webhook bots to channel message events without ignoring their own bot user ID lets status replies re-trigger command handlers indefinitely and exhaust API quotas. Filter out self-emitted events first and apply per-channel cooldown rate limits.
Source Context: chatops bot event listener
Evidence: Unfiltered message-create listeners cause bots to reply continuously to their own confirmation messages.
