# Candidate: Puppeteer Headless Zombie Processes
Target: playbooks/technology/software/backend/bots-and-automation.md
Rule: Explicitly enforce wrapper timeouts and process lifecycle cleanup handlers when launching headless browser sessions to forcefully terminate zombie Chromium processes that hang on network stalls.
Source Context: Node.js server running scheduled web scraping tasks
Evidence: Without strict external timeouts and `process.on('exit')` hooks, hanging headless browsers exhausted server memory and CPU over 48 hours, requiring a hard reboot.