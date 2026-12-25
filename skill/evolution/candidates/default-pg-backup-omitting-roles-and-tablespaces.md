# Candidate: Logical Database Dump Omitting Cluster Roles and Grants

Target: playbooks/technology/software/data/migrations-and-backups.md
Rule: When automated backup jobs dump only a single application database, restoring onto a clean server fails on missing user roles, privileges, and extensions. Export cluster-level globals alongside schema dumps and verify full application connectivity during periodic restore drills.
Source Context: relational database disaster recovery rehearsal
Evidence: Production recovery playbooks consistently note that single-database logical dumps omit cluster-scoped authentication and permission objects.
