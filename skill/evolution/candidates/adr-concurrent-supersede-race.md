# Candidate: Parallel RFCs merging conflicting decisions without rebase checks

Target: playbooks/knowledge-and-communication/writing-and-comms/rfcs-and-architecture-adrs.md
Rule: When two architecture RFCs targeting the same subsystem are approved concurrently, merging both creates contradictory accepted records that split engineering implementation. Require a single-decision-owner merge check and numbered ADR sequence validation before transitioning status to accepted.
Source Context: Distributed engineering teams approving architecture records in parallel
Evidence: Concurrent status transitions create conflicting authoritative specifications without serialization
