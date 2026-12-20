# Candidate: Server-Sent Events TCP Buffer Head-of-Line Blocking

Target: playbooks/technology/software/backend/realtime-and-websockets.md
Rule: Streaming high-volume telemetry events alongside latency-sensitive notifications over a single Server-Sent Events connection causes TCP buffer head-of-line blocking during transient network congestion. Separate low-latency alerts onto a dedicated connection or apply message prioritization and frame throttling.
Source Context: Realtime telemetry and notification SSE stream
Evidence: Critical user notifications stall behind pending high-throughput data telemetry frames in the kernel TCP send buffer.
