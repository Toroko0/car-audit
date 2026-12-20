# Candidate: Ephemeral Port Allocation Exhaustion
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Exhausting the operating system's default ephemeral port range during bursty outbound client connections blocks all new outgoing network connections. Fix: Expand the local OS ephemeral port range (ip_local_port_range = 1024 65535) and lower 	cp_fin_timeout.
Source Context: managing high-volume outbound webhook dispatch servers.
Evidence: Webhook workers fail to connect to external servers with EADDRNOTAVAIL during flash traffic events.
