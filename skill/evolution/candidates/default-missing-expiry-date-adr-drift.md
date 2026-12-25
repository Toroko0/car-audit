# Candidate: Undated Architecture Decisions Treated as Permanent Mandates

Target: playbooks/knowledge-and-communication/writing-and-comms/rfcs-and-architecture-adrs.md
Rule: When architecture decision records omit review triggers or validity conditions, future teams follow temporary constraints long after the original traffic or tooling bottleneck vanished. Include an explicit revisit condition and review date in every accepted record so outdated constraints expire cleanly.
Source Context: Engineering team inheriting legacy service design records written during early rapid growth
Evidence: Without explicit review triggers, temporary trade-offs harden into unexamined institutional defaults.
