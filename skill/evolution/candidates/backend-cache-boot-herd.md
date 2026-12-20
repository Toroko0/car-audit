# Candidate: Thundering Herd on Boot
Target: playbooks/technology/software/data/caching-and-search.md
Rule: Pre-warm critical caches during application startup or deployment phases before opening the load balancer health checks.
Source Context: New cluster deployment
Evidence: The newly deployed cluster immediately crashed the database because all caches were cold simultaneously.
