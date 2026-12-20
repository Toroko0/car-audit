# Candidate: MP4 Video FastStart moov Atom Placement Streaming Delay

Target: playbooks/technology/software/backend/media-and-binary-pipelines.md
Rule: Encoding MP4 video files without placing the index moov atom at the start of the file forces video players to download the entire file before playback starts. Pass -movflags +faststart to FFmpeg during MP4 encoding.
Source Context: Video transcoding and CDN media delivery pipeline
Evidence: Mobile web users experienced 15-second initial playback latency while waiting for trailing moov atom.
