# Candidate: Missing Connection Validation
Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Enable test-on-borrow or background connection validation in the pool to cull connections severed by firewalls or database restarts.
Source Context: Long-lived application database pool
Evidence: After a nightly database backup restart, the application threw 500 errors for 10 minutes trying to use severed TCP connections.
