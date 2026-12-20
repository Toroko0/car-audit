# Candidate: Database Connection Pool Starvation Timeout
Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Configure explicit connection acquisition and idle timeouts on database connection pools to prevent unreleased connections from exhausting the pool and locking out new requests.
Source Context: Application backend database connection pool manager
Evidence: The API server stopped responding entirely because a slow external query leaked pool connections until the maximum pool size of 100 connections was completely exhausted.
