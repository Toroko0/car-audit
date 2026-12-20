# Candidate: MediaStreamTrack Memory Leak
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Explicitly call `track.stop()` on all MediaStream tracks and `close()` on the RTCPeerConnection during component teardown to free hardware resources.
Source Context: Video chat component unmount
Evidence: The webcam light stayed on and the browser tab leaked 100MB of RAM every time the user navigated away from the call screen.
