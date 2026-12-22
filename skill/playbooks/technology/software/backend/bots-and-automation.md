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
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- **Headless Browser Default User Agent Block**: Running headless browser automation without overriding HeadlessChrome user agent strings triggers immediate bot blocking -> Explicitly configure full desktop User Agent string and navigator properties.
- **Shared IP Bot Rate Limiting**: Use distinct rate limit buckets for authenticated users versus IP addresses to avoid blocking NAT pools.
- **Rate Limit Retry Thundering Herd**: Retrying rate limited API calls at fixed intervals without random jitter causes thundering herd request spikes -> Implement exponential backoff with full jitter when handling 429 response codes.
- **Webhook Listener Synchronous Execution Timeout**: Synchronously processing complex automation logic inside webhook receiver endpoints causes gateway timeouts -> Enqueue webhook payloads immediately to worker queue and return HTTP 202.
- **Bot Webhook Secret Token Unverified Impersonation**: Accepting incoming HTTP POST requests on bot webhook endpoints without validating header secret tokens allows unauthorized payload injection. Verify secret token headers match configured secret keys on every update.
- **Celery Worker Task Acknowledgment Loss on Abrupt Termination**: Acknowledging Celery background tasks prior to execution allows tasks to be lost if worker containers are abruptly terminated by SIGKILL. Enable late task acknowledgment task_acks_late True to re-queue uncompleted jobs.
- **Cron Job Catch-Up Scheduler Thundering Herd Spike**: Waking up from downtime with catch-up execution enabled fires all missed cron job intervals simultaneously, overloading database connection pools. Cap catch-up run limits or execute only the latest missed interval.
- **Cron Job Distributed Lock Expiry Execution Overlap**: Running scheduled cron tasks with a Redis distributed lock TTL shorter than the worst-case job duration allows secondary workers to spawn duplicate runs. Match lock TTL to max execution timeout with auto-renewal leases.
- **Discord Interaction 3-Second Deferral Response Expiry**: Failing to issue an initial deferral response within 3 seconds of a Discord interaction request causes the interaction token to expire. Send an initial deferral payload before processing long-running bot commands.
- **Automation Bot Dry-Run Mode Mutation Execution Leak**: Executing automated database or API mutations before validating dry_run configuration flags allows test runs to modify live production records. Wrap all side-effect calls in strict dry-run conditional checks.
- **GitHub App Installation Token 1-Hour Expiry Silent Failure**: Caching GitHub App installation tokens beyond their 1-hour expiration time causes downstream API calls to fail with 401 Unauthorized errors. Refresh installation access tokens before expiration when token lifetime falls under 5 minutes.
- **GitHub Action Webhook Bot Self-Echo Event Cascade**: Handling GitHub issue or PR webhooks without ignoring actions initiated by the bot user ID triggers an infinite self-echo loop. Check sender.id or bot user tokens before executing automated actions.
- Making rapid parallel requests to GitHub API mutation endpoints triggers secondary rate limits even when overall hourly quota remains available. Throttle concurrent requests and back off exponentially on HTTP 403 or 429 responses.
- Creating Playwright browser contexts or pages in automated scraping loops without explicit closing leads to unreleased Chromium process memory leaks. Close browser contexts and pages explicitly in finally blocks.
- Launching Puppeteer browser instances in Docker containers without init or explicit process reaping leaves orphaned Chrome zombie processes in memory. Use a lightweight init daemon like dumb-init or call browser.close() in process exit handlers.
- Processing heavy tasks or database queries synchronously inside Slack command webhooks causes Slack to retry requests after a 3-second timeout. Return HTTP 200 immediately and process work asynchronously in background queues.
- Processing concurrent Telegram webhook updates out of order corrupts conversational state machines. Sequence incoming webhook updates by monotonically increasing update_id per chat session.
- Calculating rate limiter token refills using integer millisecond arithmetic without bounds checking overflows 32-bit integers after long idle periods. Clamp token bucket refill calculations to the maximum capacity.
- Validating webhook HMAC signatures without checking payload timestamps against maximum allowed clock drift allows attackers to replay old webhook requests. Reject webhook signatures where the timestamp header deviates by more than 300 seconds.
- Computing HMAC signatures over parsed and re-stringified JSON request bodies fails due to key reordering and whitespace changes. Verify HMAC signatures against the unparsed raw request buffer.
- Close both browser contexts and browser processes in a `finally` block after each automation job so exceptions do not leave Chromium processes and resources running.
- Always configure cron schedules and automated job triggers using UTC to prevent disruptions during Daylight Saving Time transitions.
- When revoking or rotating automated bot authentication tokens, the control plane must send real-time invalidation pub sub messages or short TTL cache purges across all downstream worker nodes. Cache propagation delays allow compromised or rotated bot tokens to remain operational against distributed API nodes during the cache window.
- Automated workflow execution engines must persist an atomic idempotency lock in a database transaction BEFORE initiating external side-effect API calls. Asynchronous state checks before lock acquisition allow parallel webhook retry deliveries to trigger duplicate external side-effects.
- Server-side verification of CAPTCHA solution tokens must enforce atomic single-use invalidation by caching consumed token hashes with mandatory TTL expiration. Failing to invalidate tokens upon first verification allows automated bots to replay a single valid CAPTCHA token across multiple API requests.
- Automated web crawlers must enforce strict Max-Age TTL expiration on cached robots.txt parse trees and validate HTTP 304 Not Modified headers on revalidation. Persisting stale cache representations causes crawlers to breach newly configured site owner URL disallow directives.
- Overriding JavaScript properties in automated headless browser sessions to evade anti-bot fingerprinting must consistently patch navigator.webdriver, WebGL context parameters, device memory, and plugin array attributes across all execution contexts. Partial or inconsistent overrides leak standard automation artifacts that trigger immediate IP or session bot blocks.
- Headless browser instances spawned by automation bots must configure process execution timeouts and explicitly call graceful teardown hooks with fallback OS process tree signals. Unhandled exceptions in page scripts leave orphan Chromium child processes running, leading to host memory depletion and file descriptor exhaustion.
- Do not automatically click or crawl DOM elements with `display: none`, `opacity: 0`, or zero-width dimensions during automated scraping, as WAFs use these hidden links as honeypots to instantly ban bot IP addresses.
- Distributed locks guarding background bot automation tasks must enforce mandatory lease expiration timeouts and heartbeat renewers. Unhandled worker node crashes during execution leave permanent lock keys in distributed memory stores, starving all subsequent scheduled bot iterations.
- Outbound API request dispatchers in bot frameworks must inspect HTTP 429 Too Many Requests responses and parse Retry-After header values to halt outbound traffic across all worker threads. Retrying immediately without exponential backoff or respecting platform headers triggers temporary IP subnet bans from platform APIs.
- Incoming event webhooks from chat platforms must validate the HTTP request signature AND enforce a maximum 5-minute timestamp tolerance. Accepting signed webhook payloads without timestamp bounds allows malicious actors to capture and replay historic bot command payloads.
- Retrying failed webhook or API calls on fixed constant intervals causes synchronized retry storms across bot fleets that keep recovering upstream services overloaded. Use capped exponential backoff with full random jitter and stop retrying non-idempotent or 4xx client errors immediately.
- Do not request privileged Gateway Intents (e.g., `GUILD_PRESENCES`, `GUILD_MEMBERS`) in bot applications unless strictly required for a specific, user-facing feature to avoid verification rejection and minimize mass data scraping risks.
- Explicitly enforce wrapper timeouts and process lifecycle cleanup handlers when launching headless browser sessions to forcefully terminate zombie Chromium processes that hang on network stalls.
- Retrying HTTP 429 or 503 responses immediately on fixed timers amplifies load spikes and prolongs API throttling. Honor Retry-After headers and apply exponential backoff with randomized jitter.
- Triggering recurring sync bots blindly on short schedules lets slow runs overlap and race over the same rows or rate limits. Guard every scheduled job with an explicit non-blocking lock or concurrency cap.
- Processing chat or platform webhook events without persisting seen event identifiers lets at-least-once retries post duplicate commands, double-award points, or trigger repeat deployments. Store processed event IDs with bounded TTL deduplication before running side effects.
- Processing incoming chat or webhook events without recording processed event IDs causes duplicate replies or double actions when platforms retry delayed deliveries; store handled event IDs with a short TTL and skip duplicates immediately.
- When automation bots listen to generic message events without ignoring their own bot ID, every outbound reply re-triggers the webhook in an endless loop; filter out self-authored and bot-typed events first.
- Record processed webhook delivery IDs inside a durable store with a bounded TTL and ignore duplicates safely before executing side effects. Upstream providers deliver at-least-once webhooks and retry on slow 200 responses.

