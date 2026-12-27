---
id: technology/software/backend/bots-and-automation
pillar: technology
subdomain: software
tags: [bots, webhooks, cron, rate-limiting, automation]
file_types: ["*.py", "*.ts", "*.js", "*.sh", "*.yaml", "*.yml"]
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

## Line-Level & Implementation Checks
- **Raw-body HMAC verification**: Check webhook signature validators hash the raw unparsed request bytes (`req.rawBody` / `await request.arrayBuffer()`) with `timingSafeEqual`, never `JSON.stringify(req.body)`.
- **Self-echo & loop guard**: Verify event handlers check `event.sender.id === BOT_ID` or `event.subtype === "bot_message"` at the very top of the handler before any DB/LLM/API call.
- **Subprocess & HTTP safety in Python/shell bots**: Check `subprocess.run(..., shell=False, check=True, timeout=...)` (never `shell=True` with interpolated inputs) and `requests`/`httpx` calls set explicit `timeout=`.
- **Distributed lock & mutation cap**: Confirm cron/worker loops acquire a TTL-bounded lock and enforce `actions_count <= MAX_ACTIONS_PER_RUN` before committing batch mutations.

## Verification Commands
- `pytest -q tests/bots/` / `npm test` — runs self-echo suppression, HMAC raw-body, and rate-limit backoff tests.
- `shellcheck scripts/*.sh` / `ruff check .` — catches unquoted shell variables, `shell=True` hazards, and Python lint errors.
## Learned Edge Cases
*(Cap: <= 12 bullets. Curated core invariants; long-tail rules live in `skill/rules-catalog.json` -> `skill/rules.json`.)*
- **Webhook Listener Synchronous Execution Timeout**: Synchronously processing complex automation logic inside webhook receiver endpoints causes gateway timeouts -> Enqueue webhook payloads immediately to worker queue and return HTTP 202.
- Close both browser contexts and browser processes in a `finally` block after each automation job so exceptions do not leave Chromium processes and resources running.
- Automated web crawlers must enforce strict Max-Age TTL expiration on cached robots.txt parse trees and validate HTTP 304 Not Modified headers on revalidation. Persisting stale cache representations causes crawlers to breach newly configured site owner URL disallow directives.
- Do not request privileged Gateway Intents (e.g., `GUILD_PRESENCES`, `GUILD_MEMBERS`) in bot applications unless strictly required for a specific, user-facing feature to avoid verification rejection and minimize mass data scraping risks.
- Retrying HTTP 429 or 503 responses immediately on fixed timers amplifies load spikes and prolongs API throttling. Honor Retry-After headers and apply exponential backoff with randomized jitter.
- Do not automatically click or crawl DOM elements with `display: none`, `opacity: 0`, or zero-width dimensions during automated scraping, as WAFs use these hidden links as honeypots to instantly ban bot IP addresses.
- Making rapid parallel requests to GitHub API mutation endpoints triggers secondary rate limits even when overall hourly quota remains available. Throttle concurrent requests and back off exponentially on HTTP 403 or 429 responses.
- Processing heavy tasks or database queries synchronously inside Slack command webhooks causes Slack to retry requests after a 3-second timeout. Return HTTP 200 immediately and process work asynchronously in background queues.
- Server-side verification of CAPTCHA solution tokens must enforce atomic single-use invalidation by caching consumed token hashes with mandatory TTL expiration. Failing to invalidate tokens upon first verification allows automated bots to replay a single valid CAPTCHA token across multiple API requests.
- Processing concurrent Telegram webhook updates out of order corrupts conversational state machines. Sequence incoming webhook updates by monotonically increasing update_id per chat session.
- **Shared IP Bot Rate Limiting**: Use distinct rate limit buckets for authenticated users versus IP addresses to avoid blocking NAT pools.
