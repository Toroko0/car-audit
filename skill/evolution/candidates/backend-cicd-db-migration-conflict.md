# Candidate: Concurrent DB Migrations
Target: playbooks/technology/software/infra-and-sre/ci-cd-and-deployments.md
Rule: Wrap automated database migrations in a distributed lock or use deployment queues to ensure only one migration runs against the database at a time.
Source Context: Automated schema upgrades
Evidence: Two auto-scaling web pods booted simultaneously and ran the same `CREATE TABLE` migration, crashing one pod with a table already exists error.
