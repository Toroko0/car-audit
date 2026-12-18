# Candidate: External I/O During DB Lock
Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Never execute slow external HTTP calls or file I/O while holding a database connection from the pool.
Source Context: Third-party API integration
Evidence: The database connection pool maxed out because threads were waiting on a 5-second Stripe API call before committing the transaction.
