# Candidate: Service Worker Range Request Failures
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Explicitly bypass the Service Worker cache for HTTP 206 Partial Content range requests (like video streaming) to prevent playback breakage.
Source Context: PWA video streaming
Evidence: Safari users could not scrub through the video timeline because the Service Worker returned a 200 OK instead of a 206 Partial response.
