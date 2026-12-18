# Candidate: Headless Browser Stealth Evasion Attribute Inconsistency

Target: playbooks/technology/software/backend/bots-and-automation.md
Rule: Overriding JavaScript properties in automated headless browser sessions to evade anti-bot fingerprinting must consistently patch navigator.webdriver, WebGL context parameters, device memory, and plugin array attributes across all execution contexts. Partial or inconsistent overrides leak standard automation artifacts that trigger immediate IP or session bot blocks.
Source Context: Automated Web data collection and browser stealth agent
Evidence: Anti-bot challenge scripts flag automated headless session because WebGL vendor string overrides do not match user-agent screen dimensions and navigator plugin arrays.
