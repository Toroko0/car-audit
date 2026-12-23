# Candidate: Architecture Proposals Omitting Storage Growth And Retention Ceilings

Target: playbooks/knowledge-and-communication/writing-and-comms/rfcs-and-architecture-adrs.md
Rule: Approving a new event log or audit table in a design proposal without stating maximum payload size, expected write rate, and retention cutoff causes silent disk exhaustion months after launch. Include quantified growth projections, hard payload bounds, and automated archival thresholds inside every data-bearing proposal.
Source Context: Engineering design review for stateful storage systems and event logging pipelines
Evidence: Technical specification standards require explicit capacity bounds and lifecycle rules to prevent unbounded resource growth in production.
