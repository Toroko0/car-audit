# Candidate: Intermediate Transcode Temp File Leak
Target: playbooks/technology/software/backend/media-and-binary-pipelines.md
Rule: Writing intermediate binary transcode files to disk without try finally cleanup leaks disk space on worker crashes -> Scope temporary media files inside try finally blocks or auto cleaning directories.
Source Context: Media processing pipeline generating temporary image and video derivatives
Evidence: Transcode exceptions abandon intermediate files on local filesystem depleting worker storage over time
