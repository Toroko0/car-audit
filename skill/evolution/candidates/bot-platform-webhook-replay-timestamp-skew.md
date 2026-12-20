# Candidate: Messaging Bot Webhook Payload Replay Timestamp Skew

Target: playbooks/technology/software/backend/bots-and-automation.md
Rule: Incoming event webhooks from chat platforms must validate the HTTP request signature AND enforce a maximum 5-minute timestamp tolerance. Accepting signed webhook payloads without timestamp bounds allows malicious actors to capture and replay historic bot command payloads.
Source Context: Multi-platform messaging bot event receiver service
Evidence: Attacker captures historical bot admin command HTTP POST payload and replays it hours later to re-trigger administrative bot execution.
