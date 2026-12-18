# Candidate: Autoscaling Connection Storm
Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Calculate the maximum absolute database connections (`max_pods * connections_per_pod`) to ensure aggressive auto-scaling does not exceed the database server's hard connection limit.
Source Context: Auto-scaling web workers
Evidence: A sudden traffic spike scaled the web tier to 200 pods, instantly opening 4,000 DB connections and crashing the primary database.
