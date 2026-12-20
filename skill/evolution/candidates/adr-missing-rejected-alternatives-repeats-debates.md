# Candidate: ADR Records Omitting Rejected Alternatives Trigger Repeat Debates
Target: playbooks/knowledge-and-communication/writing-and-comms/rfcs-and-architecture-adrs.md
Rule: Authoring architecture decision records that capture only the final choice without listing rejected alternatives and decisive constraints causes subsequent teams to question and re-open settled trade-offs. Document each considered option alongside the concrete reason it was declined.
Source Context: Engineering team architecture decision record repository
Evidence: Incoming maintainers propose replacing the chosen queue technology every year because prior ADRs omit why simpler options failed latency tests.
