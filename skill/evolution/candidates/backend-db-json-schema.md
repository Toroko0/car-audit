# Candidate: Implicit Schema Drift in JSON
Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Validate JSON payloads against a strict schema (e.g., JSON Schema) before insertion into the database to prevent untyped data rot over time.
Source Context: Schemaless event storage
Evidence: Downstream analytics pipelines broke because an upstream service started sending `user_id` as a string instead of an integer inside the JSON column.
