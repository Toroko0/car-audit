# Candidate: Server-Sent Events Idle Connection Drop Without Periodic Keepalive

Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Server-Sent Events HTTP streaming responses left idle allow intermediate proxies to terminate connections after 60s idle timeouts. Send periodic ping comment frames every 15s to keep connections alive.
Source Context: Real-time event streaming HTTP response handler
Evidence: Long-running event stream dropped by ingress proxy after 60 seconds of client inactivity.
