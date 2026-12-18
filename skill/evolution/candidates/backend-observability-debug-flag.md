# Candidate: Production Debug Flag Left On
Target: playbooks/technology/software/infra-and-sre/observability-and-alerting.md
Rule: Enforce environment-specific configurations that strictly disable framework debug modes (e.g., Django DEBUG, Laravel APP_DEBUG) in production.
Source Context: Application deployment config
Evidence: A 500 error revealed the entire database connection string and AWS keys to the user because the debug flag was accidentally deployed as true.
