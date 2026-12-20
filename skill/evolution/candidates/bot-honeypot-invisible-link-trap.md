# Candidate: Bot Honeypot Invisible Link Trap
Target: playbooks/technology/software/backend/bots-and-automation.md
Rule: Do not automatically click or crawl DOM elements with `display: none`, `opacity: 0`, or zero-width dimensions during automated scraping, as WAFs use these hidden links as honeypots to instantly ban bot IP addresses.
Source Context: Automated web scraper navigating paginated search results
Evidence: The scraper hit a visually hidden `<a>` tag placed off-screen by the target website, which immediately triggered a permanent Cloudflare IP block.