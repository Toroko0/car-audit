# Candidate: Silent default arrival window without SLA buffer

Target: playbooks/operations-and-logistics/supply-and-delivery/field-service-and-dispatch.md
Rule: Promising an unbuffered two-hour dispatch window by default causes cascading SLA misses whenever the first morning repair runs over. Set arrival windows using historical p90 job duration plus travel buffer and auto-notify customers before the slot slips.
Source Context: Regional technician dispatch and scheduled home maintenance routing
Evidence: Service reliability principles recommend deriving external commitments from tail latency percentiles rather than average completion times.
