# Candidate: GStreamer Pipeline Element Unreleased State Memory Leak

Target: playbooks/technology/software/backend/media-and-binary-pipelines.md
Rule: Releasing GStreamer pipelines without setting pipeline state to GST_STATE_NULL leaves native C memory buffers uncollected. Set pipeline state to NULL explicitly before releasing pipeline references.
Source Context: Real-time media streaming and transcoding engine
Evidence: Native memory grew steadily across GStreamer stream sessions until worker node experienced kernel OOM.
