# Candidate: Mixed Local and UTC Timestamps Skewing Incident Timelines

Target: playbooks/knowledge-and-communication/writing-and-comms/runbooks-and-postmortems.md
Rule: When incident responders paste chat excerpts in local time alongside server logs in UTC without explicit offsets, postmortem timelines appear out of order and misattribute root cause delays. Standardize every timeline entry to UTC with explicit zone labels before publishing the review.
Source Context: Distributed operations team reconstructing a cross-region outage sequence from logs and chats
Evidence: Unlabeled timezone mixing creates apparent causal inversions during retrospective incident analysis.
