# Candidate: Server-Sent Events HTTP2 Max Concurrent Streams Limit

Target: playbooks/technology/software/backend/realtime-and-websockets.md
Rule: Opening multiple Server-Sent Events streams over a single HTTP2 connection hits the browser or server concurrent streams limit. Share a single SSE stream across browser tabs using BroadcastChannel or SharedWorker.
Source Context: Client-side Server-Sent Events connection manager
Evidence: Opening 6 tabs with individual SSE streams exhausted HTTP2 stream limits, blocking subsequent HTTP requests.
