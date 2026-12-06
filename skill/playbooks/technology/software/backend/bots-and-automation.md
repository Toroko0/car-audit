---
id: technology/software/backend/bots-and-automation
pillar: technology
subdomain: software
tags: [bots, webhooks, cron, rate-limiting, automation]
---
# Domain Playbook: Bots & Automation

*Covers: Slack/Discord/GitHub bots, scheduled cron jobs, browser/API automation, webhook responders, and self-triggering workflow guardrails.*

## Map
- **Trigger sources**: Inbound webhooks, cron schedules, queue events, or polling loops.
- **Loop & echo boundary**: Bot identity (`bot_id` / `app_id`), event deduplication key, and self-echo suppression rules.
- **Execution & concurrency**: Distributed lock / lease, per-target rate limiter, checkpoint cursor, and max runtime budget.
- **External platform constraints**: Slack `3s` ack window, Discord interaction `3s` defer, GitHub API secondary rate limits (`403`/`429`).
- **Kill switch & blast radius**: Dry-run flag, per-run mutation cap, and emergency disable toggle.

## Simulate
- **Self-trigger feedback trace**: Bot posts a comment/message -> platform fires `comment_created` webhook -> verify handler drops events where `sender.id == bot_id` or `bot_marker` is present before any LLM/API call.
- **Ack-window latency check**: Inbound Slack/webhook handler verifies HMAC signature, enqueues payload, and returns HTTP `200` in `< 500ms` (well inside `3s` platform timeout), offloading work to an async worker.
- **Cron overlap math**: If job runs every `5 min` and worst-case run takes `7 min`, two instances overlap and double-process; verify distributed lock TTL (`> max_run`) or `concurrency: forbid` + overrun metrics.
- **Catch-up & burst cap**: After a 2-hour outage, cron wakes up with `24` missed intervals or `5,000` pending events; verify max batch size per tick (`<= 100`) and rate-limit pacing (`Retry-After` respected) so platform doesn't ban the bot.
- **Dry-run & cap verification**: Before bulk mutations (closing stale PRs, DMing users), assert `max_actions_per_run` circuit breaker halts if threshold (e.g., `> 50` targets) is unexpectedly exceeded.

## Typical Failures
| Anti-Pattern | Symptom / Trigger | Failure Mode |
| :--- | :--- | :--- |
| Missing self-echo filter | Bot replies to channel or edits issue | Infinite reply loop burns API quota and floods users |
| Heavy work before webhook `200` | Handler runs DB/LLM query before replying | Platform hits `3s` timeout, marks failed, and retries 3x |
| Overlapping cron executions | Run duration exceeds schedule interval | Duplicate writes, race conditions, and DB lock contention |
| Ignoring `Retry-After` headers | Fixed retry loop hits `429` rate limit | IP/token suspended by upstream platform (Slack/GitHub/X) |
| Unbounded catch-up after downtime | Job processes entire backlog in one burst | Downstream outage or mass spam notifications to users |
| Hardcoded bot credentials in scripts | Script shared or logged in CI output | Immediate token leak and unauthorized workspace actions |
| No max-mutation circuit breaker | Buggy query matches 100% of records | Mass accidental deletion, closure, or notification blast |

## Edge Cases
- **Webhook signature verification on raw bytes**: Parsing JSON and re-stringifying changes whitespace/key order and breaks HMAC-SHA256 verification; verify against exact raw request buffer.
- **Timezone & DST in cron expressions**: `0 2 * * *` in local TZ skips once in spring and runs twice in autumn; schedule crons in UTC and store last-run checkpoint in UTC.
- **Partial pagination failure**: Scraper/sync bot fails on page 17 of 20; without per-page cursor checkpoints, restart re-processes pages 1-16 and duplicates non-idempotent side effects.
- **Bot removed / token revoked mid-run**: Handle `401`/`403`/`channel_not_found` permanently (mark integration paused) instead of retrying forever.
- **Prompt injection via untrusted input**: Bots reading public issues/messages and passing them to tools must treat text as untrusted data, never executable instructions.

## Personas
- **Chatty Echo Loop**: Replies to its own status message in a shared channel, generating 400 messages in 60 seconds.
- **3.1-Second Webhook Platform**: Drops the connection at `3,000ms` and immediately retries the exact webhook payload 3 times.
- **Midnight DST Cron**: Fires twice at 01:30 AM or skips a daily billing summary during daylight saving shift.
- **Runaway Cleanup Rule**: A malformed date filter matches `12,000` active issues instead of `12` stale ones.

## Learned Edge Cases
*(Cap: <= 12 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
