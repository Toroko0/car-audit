# Candidate: Treat Accepted ADRs as Immutable and Supersede via New Records
Target: playbooks/knowledge-and-communication/writing-and-comms/rfcs-and-architecture-adrs.md
Rule: Never rewrite the context or decision body of an accepted Architecture Decision Record; create a new ADR for changed decisions and update only the old record's status header to `Superseded by ADR-XXXX` with bi-directional links.
Source Context: Engineering decision log maintenance across architectural changes
Evidence: Editing old ADRs in place erases historical constraints and causes teams to repeat previously rejected tradeoffs.
