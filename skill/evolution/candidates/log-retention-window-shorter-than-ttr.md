# Candidate: Short Log Retention Deletes Evidence Before Postmortem Review

Target: playbooks/knowledge-and-communication/writing-and-comms/runbooks-and-postmortems.md
Rule: Configuring high-volume error logs to rotate after seventy-two hours wipes out the earliest anomaly signals before engineers complete a delayed incident review the following week. Snapshot affected log slices into immutable storage inside the initial incident response checklist.
Source Context: On-call incident response and delayed postmortem evidence collection process
Evidence: Multi-day weekend outages frequently surpass three-day rolling log buffers before formal timeline reconstruction begins.
