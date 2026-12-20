# Candidate: Telegram Webhook Out-of-Order Update ID State Corruption

Target: playbooks/technology/software/backend/bots-and-automation.md
Rule: Processing concurrent Telegram webhook updates out of order corrupts conversational state machines. Sequence incoming webhook updates by monotonically increasing update_id per chat session.
Source Context: Telegram bot webhook update processor
Evidence: Out-of-order update processing caused conversation state to revert to an earlier prompt.
