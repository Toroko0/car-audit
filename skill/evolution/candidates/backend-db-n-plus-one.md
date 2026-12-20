# Candidate: N+1 Query in ORM Serialization
Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Use dataloaders or explicit eager loading in ORMs when serializing lists of entities with nested relations.
Source Context: REST API returning list of users and posts
Evidence: Fetching 100 users resulted in 101 database queries, slowing the endpoint to 3 seconds.
