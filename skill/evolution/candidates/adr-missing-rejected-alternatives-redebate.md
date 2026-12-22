# Candidate: Architecture Decision Records Without Rejected Alternatives Lose Context
Target: playbooks/knowledge-and-communication/writing-and-comms/rfcs-and-architecture-adrs.md
Rule: Documenting only the winning design choice leaves future engineers wondering why simpler options were skipped and triggers repeated re-debates. Record considered alternatives, explicit non-goals, and concrete tradeoff reasons alongside the final decision.
Source Context: software architecture governance documentation
Evidence: An engineering team nearly reverted to a previously rejected database layout because the original ADR omitted the scaling bottleneck that ruled it out.
