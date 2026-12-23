# Candidate: Locale-Naive Keyword Filters Triggering Cross-Language False Bans

Target: playbooks/operations-and-logistics/community-and-moderation/trust-and-safety-abuse-loops.md
Rule: Applying a single-language exact-substring moderation filter globally flags benign words in other languages and triggers automated suspensions. Scope automated keyword rules by detected message locale and route ambiguous cross-language matches to human review before penalizing accounts.
Source Context: Multi-region community moderation pipeline handling multilingual posts under automated abuse controls
Evidence: Internationalization guidance notes that substring matching without locale awareness produces systematic false positives across scripts and languages.
