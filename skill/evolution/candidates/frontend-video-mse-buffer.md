# Candidate: MSE Buffer Exhaustion
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Monitor Media Source Extensions (MSE) buffer health and manually evict old video segments to prevent QuotaExceeded memory crashes on long streams.
Source Context: Live streaming player
Evidence: Watching a live stream for 2 hours crashed the smart TV browser because the video buffer consumed all available RAM.
