# Candidate: Server-Sent Events NGINX Ingress Proxy Buffering Delay

Target: playbooks/technology/software/backend/realtime-and-websockets.md
Rule: Routing Server-Sent Events through NGINX proxies without disabling response buffering causes events to be held in proxy memory buffers rather than streamed immediately to clients. Include X-Accel-Buffering no headers on SSE streams.
Source Context: SSE HTTP response headers and NGINX reverse proxy
Evidence: EventSource messages were delayed by up to 30 seconds until NGINX proxy buffer filled completely.
