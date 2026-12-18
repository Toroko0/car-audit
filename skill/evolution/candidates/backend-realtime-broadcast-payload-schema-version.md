# Candidate: Realtime PubSub Broadcast Payload Schema Version Mismatch

Target: playbooks/technology/software/backend/realtime-and-websockets.md
Rule: Broadcasting raw untyped JSON payloads across real-time WebSocket channels without schema version tags causes client deserialization crashes during rolling server deployments. Wrap broadcast payloads in versioned envelope schemas.
Source Context: Real-time broadcast event serialization engine
Evidence: Rolling deployment emitting updated JSON payload field crashed connected web clients running legacy frontend code.
