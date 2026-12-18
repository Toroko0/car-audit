# Candidate: Puppeteer Headless Chrome Zombie Process Accumulation

Target: playbooks/technology/software/backend/bots-and-automation.md
Rule: Launching Puppeteer browser instances in Docker containers without init or explicit process reaping leaves orphaned Chrome zombie processes in memory. Use a lightweight init daemon like dumb-init or call browser.close() in process exit handlers.
Source Context: Containerized Puppeteer headless browser automation container
Evidence: Container PID limit reached after 24 hours of operation due to accumulated defunct chrome processes.
