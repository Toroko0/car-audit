# Candidate: Cost Analysis Bypass
Target: playbooks/technology/software/security/appsec-and-threat-modeling.md
Rule: Apply query complexity cost analysis before execution, and ensure aliases cannot be used to bypass depth limits.
Source Context: GraphQL security middleware
Evidence: An attacker aliased the same expensive field 500 times, bypassing the depth limit and crashing the database.
