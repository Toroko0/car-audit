# Candidate: WebSocket Client Frame Masking Key Entropy Leak

Target: playbooks/technology/software/backend/realtime-and-websockets.md
Rule: Reusing static or low-entropy 32-bit masking keys across WebSocket client frames enables malicious reverse proxies to poison downstream cache headers via frame XOR alignment attacks. Ensure client libraries generate cryptographically secure random 4-byte mask keys for every transmitted frame.
Source Context: High-throughput WebSocket client frame generator
Evidence: Reverse proxies misinterpret unmasked frame payloads as HTTP pipelined requests when masking keys repeat across sequential client messages.
