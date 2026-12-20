# Candidate: Server Sent Events Response Buffering Stall
Target: playbooks/technology/software/backend/realtime-and-websockets.md
Rule: Streaming Server Sent Events through reverse proxies without disabling response buffering delays event delivery -> Include X Accel Buffering no header on SSE HTTP responses.
Source Context: Real time event stream server broadcasting Server Sent Events behind NGINX
Evidence: Reverse proxies buffer SSE chunks until buffer reaches 4KB stalling real time event delivery to client applications
