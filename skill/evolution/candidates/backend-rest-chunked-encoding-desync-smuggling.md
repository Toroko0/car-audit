# Candidate: REST HTTP Chunked Encoding Length Desync Request Smuggling

Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Forwarding HTTP/1.1 requests where reverse proxies and backend servers disagree on Transfer-Encoding chunk extensions or duplicate Content-Length headers enables HTTP request smuggling and cache poisoning.
Source Context: Edge reverse proxy forwarding HTTP requests to backend application servers
Evidence: Secondary user request receives cached response intended for primary request due to chunk pipeline desync
