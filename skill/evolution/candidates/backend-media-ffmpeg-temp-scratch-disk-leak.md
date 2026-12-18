# Candidate: FFmpeg Temporary Scratch Directory Disk Leak

Target: playbooks/technology/software/backend/media-and-binary-pipelines.md
Rule: Storing intermediate FFmpeg video transcode chunks in shared temp directories without automated cleanup in failure handlers fills disk volumes. Wrap intermediate file generation in isolated temp contexts with guaranteed deletion.
Source Context: Media processing background worker scratch storage
Evidence: Interrupted transcode jobs left 50GB of orphaned temporary video files, filling the root disk partition.
