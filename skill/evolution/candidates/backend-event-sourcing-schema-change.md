# Candidate: Event Schema Upcasting
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Never alter or delete historical events. Use upcasters in the read model to gracefully transform legacy event payloads into the current schema format.
Source Context: Event store migration
Evidence: A developer added a required field to an event schema, instantly crashing the projection builder when it encountered older, non-compliant events.
