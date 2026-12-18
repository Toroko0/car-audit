# Candidate: Silent String Truncation
Target: playbooks/technology/software/data/data-pipelines-and-etl.md
Rule: Enable strict SQL modes to fail fast on data truncation rather than silently inserting partial strings.
Source Context: User import pipeline
Evidence: Long email addresses were silently truncated to 50 characters, breaking password resets.
