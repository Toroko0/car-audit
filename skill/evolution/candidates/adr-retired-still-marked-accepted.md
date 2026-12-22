# Candidate: ADRs Left Un-Superseded Contradict Current Production Architecture
Target: playbooks/knowledge-and-communication/writing-and-comms/rfcs-and-architecture-adrs.md
Rule: Allowing retired architecture decision records to stay marked accepted long after systems migrate misleads new engineers reading the repo into following obsolete patterns. Keep decision records immutable but explicitly update older headers to superseded with a direct link to the replacement ADR.
Source Context: engineering architecture documentation
Evidence: Adding superseded cross-links prevented new hires from implementing deprecated patterns during feature work.
