# Candidate: Variable Frame Rate Video Audio Desynchronization Drift

Target: playbooks/technology/software/backend/media-and-binary-pipelines.md
Rule: Transcoding Variable Frame Rate videos without explicit timestamp synchronization drifts audio out of sync with video. Pass -vsync cfr or explicit Presentation Time Stamp filters during transcoding.
Source Context: Mobile video upload processing and transcoding pipeline
Evidence: Output video audio drifted by 3 seconds from video track by minute 2 of transcode.
