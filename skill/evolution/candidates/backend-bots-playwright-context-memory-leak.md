# Candidate: Playwright Headless Browser Context Unclosed Memory Leak

Target: playbooks/technology/software/backend/bots-and-automation.md
Rule: Creating Playwright browser contexts or pages in automated scraping loops without explicit closing leads to unreleased Chromium process memory leaks. Close browser contexts and pages explicitly in finally blocks.
Source Context: Headless browser automation web scraping pipeline
Evidence: Worker Node.js memory grew by 50MB per scraped page until container crashed with OOM.
