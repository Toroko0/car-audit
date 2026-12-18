# Candidate: FFmpeg Subprocess Stderr Pipe Deadlock
Target: playbooks/technology/software/backend/media-and-binary-pipelines.md
Rule: Executing FFmpeg subprocesses without draining stderr stream buffer causes pipeline deadlocks when buffer fills -> Drain stderr asynchronously or redirect log output to temporary files.
Source Context: Video processing worker wrapping FFmpeg subprocess via standard I O pipes
Evidence: Operating system pipe buffer fills up with progress logs blocking subprocess execution indefinitely
