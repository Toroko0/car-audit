# Candidate: Zombie DB Connections on Freeze
Target: playbooks/technology/software/infra-and-sre/cloud-iac-and-finops.md
Rule: Close database connections gracefully or use a serverless connection proxy (e.g., RDS Proxy) to prevent zombie connections when environments are frozen.
Source Context: Serverless function hitting PostgreSQL
Evidence: The database connection pool filled up with sleeping connections from paused serverless environments that never disconnected.
