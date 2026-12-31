---
id: technology/software/backend/web-crawlers-and-browser-automation
pillar: technology
subdomain: software/backend
tags: ["crawlers", "scraping", "browser-automation", "puppeteer", "playwright"]
file_types: ["*.py", "*.js", "*crawl*", "*scrape*", "*spider*", "*playwright*", "*puppeteer*"]
---
# Domain Playbook: Web Crawlers & Browser Automation

*Covers: URL canonicalization and crawl-depth/budget caps (preventing calendar/faceted-search honeypot loops), SPA hydration waits and detached-DOM resilience, `robots.txt` and polite rate-limiting/backoff compliance, handling HTTP 403/429 access blocks responsibly (using authorized APIs rather than hammering targets), headless browser memory/process cleanup, selector drift tripwires, crawl-frontier deduplication/checkpointing, and SSRF egress isolation.*

## Map
- **Scope Boundary**: Polite crawling architecture, browser-automation reliability, resource safety, and authorized data-ingestion resilience—does not cover bypassing CAPTCHAs, evading anti-bot access controls, or general workflow orchestration (`bots-and-automation.md`).
- **Frontier & Loop Controls**: URL canonicalization (stripping session/sort/tracking params), strict `max_depth`, per-domain URL/time/byte budgets, and cycle detection for calendar/pagination/faceted-search traps.
- **Compliance & Block Handling**: `robots.txt` and `Retry-After` parsing, identifiable `User-Agent` with contact URL, concurrency caps per host, and immediate circuit-breaking on repeated `403`/`429` or challenge responses (escalate to official APIs or partner access instead of rotating aggressively).
- **Browser Lifecycle & DOM Reliability**: Explicit hydration/visibility/network-idle waits on SPAs, bounded navigation timeouts, deterministic `try/finally` closing of pages/contexts/browser processes, and memory-restart thresholds.
- **Security & Output Integrity**: Egress IP/DNS filtering blocking RFC1918/loopback/metadata CIDRs (SSRF defense), payload schema validation with empty-parse tripwires, and checkpointed frontier persistence for resumable runs.

## Simulate
1. **Calendar / Faceted-Search Infinite Honeypot Loop**:
   - A crawler enqueues every `<a href>` with no query-parameter normalization or max depth. It follows next-month links into the year 2099 and sorted filter permutations, exhausting RAM and disk while starving real product URLs.
2. **Premature Click on Un-Hydrated SPA Button**:
   - A Playwright or Puppeteer automation clicks a button immediately after `DOMContentLoaded` on a React/Next.js portal. Hydration detaches and replaces the node mid-click, causing flaky `Node is detached from document` failures or silent no-ops.
3. **Orphaned Headless Chromium Processes Under Error Spike**:
   - Worker code opens a fresh browser tab per URL and forgets to close contexts inside a `finally` block when navigation times out. Over a few hours, zombie Chromium processes eat all container memory and OOM-kill the host.
4. **Silent Selector Breakage Producing Empty Valid JSON**:
   - A target site renames its CSS container class. The scraper logs `200 OK` with zero exceptions while writing thousands of empty records that overwrite yesterday's good downstream feed.

## Line-Level & Implementation Checks
- **URL Canonicalization & Depth Caps**: Verify URLs strip dynamic tracking/sort parameters (`utm_*`, `sort`, `sessionid`), drop fragments, and enforce explicit `max_depth`, `max_urls_per_domain`, and wall-clock run budgets before enqueuing into the frontier.
- **Explicit Hydration & Actionability Waits**: Check that browser scripts avoid brittle fixed sleeps (`sleep(5000)`) and immediate post-load clicks; wait on explicit selectors, visibility, and actionability states (`waitForSelector` / locator assertions) with bounded timeouts.
- **Guaranteed Resource Cleanup**: Confirm every opened page, browser context, and subprocess closes inside `try/finally` or context-manager blocks (`async with`), and cap concurrent tabs per worker.
- **Polite Rate Limits & Block Circuit-Breaker**: Verify `Retry-After` honoring, exponential backoff with jitter, per-host concurrency limits, and clean shutdown/alerting on sustained `403`/`429` or challenge pages instead of infinite retries or proxy storms.
- **SSRF Guard & Non-Empty Output Assertion**: Confirm user- or link-derived URLs resolve and pass private/link-local/cloud-metadata IP blocks before fetch, and pipelines abort before publishing when extracted record counts drop sharply below baseline.

## Verification Commands
```bash
# Audit crawler and browser-automation scripts for missing timeouts, fixed sleeps, or unbounded recursion
rg -ni "(sleep\([0-9]|while\s*\(true\)|ignoreHTTPSErrors\s*:\s*true|max_depth\s*=\s*None|0\.0\.0\.0|169\.254\.169\.254)" *crawl* *scrape* *spider* *playwright* *puppeteer* *.py *.ts *.js 2>/dev/null || true
```

## Typical Failures
| Failure Mode | Signal | Impact |
| :--- | :--- | :--- |
| **Infinite calendar / facet crawl trap** | Unbounded URL frontier with raw query strings | RAM/disk exhaustion and wasted hours on synthetic URL permutations |
| **SPA hydration / detached-DOM race** | Clicks fired right after page load or bare `sleep()` | Intermittent detached-node crashes and silent missed submissions |
| **Leaked browser contexts / tabs** | Missing `finally { await page.close(); }` | Zombie Chromium processes consume host RAM until OOM kill |
| **Unbounded retry on 403 / 429 blocks** | Blind loops hammering gated endpoints | IP bans, vendor terms violation, and zero usable output |
| **Silent CSS selector drift** | `200 OK` runs writing empty/null fields downstream | Clean-looking empty feed overwrites last known good dataset |
| **Missing SSRF egress filtering** | Following arbitrary redirects or user-supplied URLs | Internal services or cloud metadata endpoints exposed via crawler |

## Edge Cases
- **Infinite Redirect Loops & Cross-Protocol Upgrades**: `http -> https -> http` or redirect chains resolving into internal IPs bypass naive initial URL validation unless every redirect hop is re-validated and capped (e.g., `<= 5` hops).
- **Large Binary Downloads Disguised as HTML**: Following a link that unexpectedly serves a multi-gigabyte archive or video stream with no `Content-Type` allowlist or max-byte streaming cap fills worker memory instantly.
- **Timezone & Locale-Dependent Date/Price Formats**: Crawling international storefronts without pinning `Accept-Language`, currency, and explicit locale parsing silently merges euros and dollars or swaps day/month formats.
- **Unclean Checkpoint Overwrites on Crash**: Writing the visited-URL frontier or output JSON straight over the previous file corrupts crawl state on worker preemption; flush checkpoints atomically.

## Personas
- **Backend / Data Engineer**: Needs bounded crawl budgets, canonicalized frontiers, atomic checkpoints, schema-drift tripwires, and reliable resource cleanup across long-running jobs.
- **Security / Platform Engineer**: Needs strict SSRF egress blocking (including redirects), TLS certificate verification enabled, container memory limits, and isolated worker sandboxes.
- **Site Reliability / Compliance Owner**: Needs identifiable `User-Agent` headers, `robots.txt` and `Retry-After` compliance, and clean alerting when endpoints require authorized API access.

## Learned Edge Cases
*(Cap: <= 50 bullets. Promoted via `modes/retro-mode.md` from `evolution/candidate-rules.md`.)*
- When crawlers enqueue raw links without path-depth limits or query-parameter canonicalization, dynamic calendar widgets and faceted-search filters trap workers in infinite URL spaces that exhaust memory and stall jobs; enforce strict `max_depth` and strip dynamic sorting/session parameters before enqueueing.
- When browser automations trigger clicks immediately after initial page load on SPAs, hydration replaces target DOM nodes mid-interaction and causes detached-node errors or missed actions; wait explicitly for element visibility/actionability or settled DOM state with bounded timeouts before interacting.
- When automated HTTP clients hit sustained `403`, CAPTCHA, or `429` responses due to strict endpoint gating or client mismatch, blindly retrying or rotating proxies wastes bandwidth and violates access policies; trip a circuit breaker, respect `Retry-After`, and switch to an authorized API or partner feed.
- When headless browser workers open tabs or contexts without `try/finally` disposal and periodic browser restarts, timed-out navigations leak Chromium processes until the container OOM-kills; wrap every session in guaranteed teardown, cap concurrency, and recycle workers on memory thresholds.
- When crawlers follow redirect chains without re-checking the resolved destination IP and enforcing hop limits, initially safe URLs can bounce straight into RFC1918 or cloud-metadata services; validate every hop against a strict egress allow/deny filter and cap redirects and response byte sizes.
