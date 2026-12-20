# Candidate: Subprocess FFmpeg Stdout Pipe Deadlock Buffer Overflow

Target: playbooks/technology/software/backend/media-and-binary-pipelines.md
Rule: Reading stdout and stderr sequentially from sub-process FFmpeg wrappers causes process deadlocks when stderr buffer fills the 64KB OS pipe capacity. Read stdout and stderr asynchronously using concurrent streams.
Source Context: Video transcoding sub-process wrapper engine
Evidence: Long-running FFmpeg transcode hung indefinitely when verbose log output filled stderr pipe buffer.
