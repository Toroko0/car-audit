# Candidate: GitHub Action Webhook Bot Self-Echo Event Cascade

Target: playbooks/technology/software/backend/bots-and-automation.md
Rule: Handling GitHub issue or PR webhooks without ignoring actions initiated by the bot user ID triggers an infinite self-echo loop. Check sender.id or bot user tokens before executing automated actions.
Source Context: GitHub webhook event handler bot service
Evidence: Bot commenting on PR triggered its own comment_created webhook in an infinite loop.
