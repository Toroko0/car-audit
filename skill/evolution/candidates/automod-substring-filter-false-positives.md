# Candidate: Auto-Moderation Keyword Filters Silencing Legitimate Help Threads
Target: playbooks/operations-and-logistics/community-and-moderation/discord-and-forum-architecture.md
Rule: Blocking common technical words with naive substring auto-mod filters catches innocent error logs and security questions, frustrating newcomers asking for help. Use word-boundary regexes, send borderline matches to a quiet review queue rather than instant deletion, and audit false positives monthly.
Source Context: community chat auto-moderation tuning
Evidence: Broad substring rules delete legitimate troubleshooting messages containing benign sub-words inside identifiers or URLs.
