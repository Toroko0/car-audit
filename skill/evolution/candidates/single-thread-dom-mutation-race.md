# Candidate: Single-Thread DOM Mutation Race
Target: playbooks/technology/software/backend/bots-and-automation.md
Rule: Executing a Headless browser click interaction immediately after page load on a Single Page Application (SPA) causes a race condition where the target DOM node hasn't been hydrated yet. Fix: Explicitly wait for specific DOM mutations, network idle states, or element visibility (waitForSelector) before executing interactions.
Source Context: writing a Puppeteer script to automate form submission on a React-based web portal.
Evidence: The script fails intermittently with 'Node is detached from document' or simply clicks a dead, un-hydrated placeholder button.
