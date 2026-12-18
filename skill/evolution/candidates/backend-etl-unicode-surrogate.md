# Candidate: Unicode Surrogate Pair DB Crash
Target: playbooks/technology/software/data/data-pipelines-and-etl.md
Rule: Sanitize 4-byte unicode characters (like emojis) if the target database encoding only supports 3-byte characters (e.g., legacy utf8).
Source Context: User feedback ingestion pipeline
Evidence: An iOS user submitted an emoji, causing the MySQL insert to throw a strict mode encoding exception.
