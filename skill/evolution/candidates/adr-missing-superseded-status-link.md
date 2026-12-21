# Candidate: ADR Record Missing Superseded Status Link
Target: playbooks/knowledge-and-communication/writing-and-comms/rfcs-and-architecture-adrs.md
Rule: Publishing a new architecture decision without marking the prior ADR Superseded with a forward link lets old and new docs contradict each other silently. Update status headers bidirectionally whenever decisions change.
Source Context: Engineering ADR repository maintenance
Evidence: New engineer configures a deprecated message pattern after finding an outdated Accepted ADR.
