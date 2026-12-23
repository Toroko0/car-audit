# Candidate: Livestream Encoder Bitrate Uplink Saturation

Target: playbooks/operations-and-logistics/events-and-travel/livestreamed-and-hybrid-events.md
Rule: When a primary video encoder pushes peak bitrate plus backup audio streams near the asymmetric upload ceiling of a venue line, packet queuing causes silent frame drops and viewer stalls. Cap total encoder egress below sixty percent of measured sustained uplink during rehearsal.
Source Context: Generic hybrid conference broadcast using a dedicated venue internet uplink
Evidence: Observed in livestream rehearsal telemetry where sustained uplink saturation triggered cascading rebuffering without throwing encoder disconnect errors.
