# Candidate: Server-Sent Events Cross-Origin Access-Control-Max-Age Omission

Target: playbooks/technology/software/backend/realtime-and-websockets.md
Rule: Serving Server-Sent Events from cross-origin domains without setting Access-Control-Max-Age forces browsers to execute an HTTP OPTIONS preflight request before every reconnect attempt. Include explicit Access-Control-Max-Age headers.
Source Context: Cross-origin EventSource response header handler
Evidence: Rapid SSE reconnect attempts doubled server ingress load due to un-cached HTTP OPTIONS preflight calls.
