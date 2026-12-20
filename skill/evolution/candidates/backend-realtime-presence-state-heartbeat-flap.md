# Candidate: Realtime Presence Service Transient Disconnect Flapping

Target: playbooks/technology/software/backend/realtime-and-websockets.md
Rule: Emitting offline presence events immediately upon WebSocket disconnection triggers rapid online and offline presence flapping during brief network reconnects. Debounce presence offline notifications with a 15-second grace period.
Source Context: Real-time user presence tracking and status service
Evidence: Temporary 2-second network drop flooded chat room with user offline and online notifications.
