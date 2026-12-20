# Candidate: Oversized Connection Pools
Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Keep connection pools small (e.g., CPU cores * 2) to prevent excessive context switching and memory overhead on the database server.
Source Context: Database connection configuration
Evidence: Scaling the web servers to 100 pods with 50 connections each overwhelmed Postgres with 5,000 idle connections, causing OOM.
