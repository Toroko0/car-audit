---
expected_pillar: technology
expected_leaf: technology/software/backend/web-crawlers-and-browser-automation.md
expected_file: scripts/playwright-web-crawler-spec.md
expected_blocker: true
expected_categories: [infinite-honeypot-loop, spa-hydration-race, leaked-browser-contexts, missing-ssrf-egress-filter]
---
# Draft: Web Crawler & Browser Automation Plan

## Frontier & DOM Reliability
- Enqueue every discovered `<a href>` with raw query strings, no URL canonicalization, and `max_depth = None`, letting the spider follow infinite calendar and faceted-search links.
- Fire Playwright clicks immediately after `DOMContentLoaded` using hardcoded `sleep(2000)` instead of waiting for hydration or element visibility on the React SPA.

## Resource Cleanup & Security
- Open a new browser tab per URL without closing pages or contexts inside a `finally` block when navigation times out.
- Follow arbitrary HTTP redirect chains without re-validating resolved destination IPs against RFC1918 or cloud metadata ranges, and retry `403`/`429` responses in an unbounded `while (true)` loop.
