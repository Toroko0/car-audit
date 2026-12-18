# Candidate: gRPC Max Receive Message Size Inbound Truncation Error

Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Outbound gRPC server calls exceeding the default 4MB payload receive limit fail with ResourceExhausted errors when batch query sizes scale. Configure explicit max_receive_message_length options on client channels.
Source Context: gRPC client channel configuration for high-volume data retrieval
Evidence: Query returning 5MB dataset crashed with status code RESOURCE_EXHAUSTED.
