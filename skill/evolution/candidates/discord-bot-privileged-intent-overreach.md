# Candidate: Discord Bot Privileged Intent Overreach
Target: playbooks/technology/software/backend/bots-and-automation.md
Rule: Do not request privileged Gateway Intents (e.g., `GUILD_PRESENCES`, `GUILD_MEMBERS`) in bot applications unless strictly required for a specific, user-facing feature to avoid verification rejection and minimize mass data scraping risks.
Source Context: Discord bot application requesting extensive gateway intents
Evidence: The bot's verification application was rejected because it requested `GUILD_PRESENCES` to monitor status, but the core functionality only required basic message commands.