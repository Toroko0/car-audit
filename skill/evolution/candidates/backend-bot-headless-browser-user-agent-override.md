# Candidate: Headless Browser Default User Agent Block
Target: playbooks/technology/software/backend/bots-and-automation.md
Rule: Running headless browser automation without overriding HeadlessChrome user agent strings triggers immediate bot blocking -> Explicitly configure full desktop User Agent string and navigator properties.
Source Context: Automated web scraping service utilizing headless browser instances
Evidence: Cloudflare and Akamai bot protection rules instantly block connections containing HeadlessChrome in user agent header
