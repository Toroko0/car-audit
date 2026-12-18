# Candidate: Discord Interaction 3-Second Deferral Response Expiry

Target: playbooks/technology/software/backend/bots-and-automation.md
Rule: Failing to issue an initial deferral response within 3 seconds of a Discord interaction request causes the interaction token to expire. Send an initial deferral payload before processing long-running bot commands.
Source Context: Discord bot gateway interaction handler
Evidence: Bot command taking 4s to complete returned interaction token expired error to user in Discord client.
