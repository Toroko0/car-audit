# Candidate: Infinite Honeypot Traversal
Target: playbooks/technology/software/backend/bots-and-automation.md
Rule: Crawling a website without implementing strict URL path depth limits or query parameter normalizations traps the bot in dynamically generated 'calendar' or 'faceted search' honeypots. Fix: Enforce a strict max crawl depth (e.g., depth=3) and canonicalize URLs to strip dynamic sorting parameters before enqueuing them.
Source Context: building an automated e-commerce web scraper to monitor competitor pricing.
Evidence: The scraper consumes 100GB of RAM and crashes after spending 12 hours exclusively downloading the year 2099 from a dynamically generated calendar widget.
