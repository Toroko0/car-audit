# Candidate: Headless Browser Zombie Child Process Resource Leak

Target: playbooks/technology/software/backend/bots-and-automation.md
Rule: Headless browser instances spawned by automation bots must configure process execution timeouts and explicitly call graceful teardown hooks with fallback OS process tree signals. Unhandled exceptions in page scripts leave orphan Chromium child processes running, leading to host memory depletion and file descriptor exhaustion.
Source Context: Automated Web scraping and document rendering bot engine
Evidence: Script crashes during page navigation leave orphan browser child processes running indefinitely until server memory is exhausted.
