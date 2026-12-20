# Candidate: Bot Automation Side-Effect Idempotency Lock Race

Target: playbooks/technology/software/backend/bots-and-automation.md
Rule: Automated workflow execution engines must persist an atomic idempotency lock in a database transaction BEFORE initiating external side-effect API calls. Asynchronous state checks before lock acquisition allow parallel webhook retry deliveries to trigger duplicate external side-effects.
Source Context: Event-driven automation workflow execution engine
Evidence: Two duplicate webhook retry payloads processed concurrently by separate worker threads both pass non-atomic state check and dispatch duplicate external API commands.
