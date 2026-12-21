# Candidate: Architecture RFCs Skip Explicit Migration and Rollback Cost Estimate
Target: playbooks/knowledge-and-communication/writing-and-comms/rfcs-and-architecture-adrs.md
Rule: Include a concrete incremental migration plan, coexistence period, and rollback trigger inside every RFC proposing a replacement system. Green-field end-state diagrams conceal the real multi-quarter cost of migrating live traffic safely.
Source Context: Engineering RFC detailing a clean new service design without explaining how legacy callers move
Evidence: Implementation stalled halfway through dual-write complexity omitted from the original doc; adding migration phases upfront kept estimates realistic.
