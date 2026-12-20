# Candidate: N+1 ORM Lazy Fetch Cascade
Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Iterating through a collection of parent entities and accessing a lazily-loaded child relationship inside a loop issues N individual database queries, causing severe latency spikes. Fix: Use eager loading (JOIN FETCH or select_related / prefetch_related) to load all parent and child entities in a single unified SQL query.
Source Context: rendering an API endpoint that lists 100 user orders along with their items.
Evidence: Backend performance monitoring shows 101 separate SQL queries executed for a single API request, increasing response time from 10ms to 2.5s.
