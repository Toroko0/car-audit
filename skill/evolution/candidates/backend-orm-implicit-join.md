# Candidate: Implicit Cross Join Explosion
Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Audit ORM filter conditions that span multiple many-to-many relationships to prevent implicit, catastrophic cross joins.
Source Context: Complex analytical query generation
Evidence: A dynamically generated ORM filter caused the database CPU to max out by producing a 10-billion row Cartesian product.
