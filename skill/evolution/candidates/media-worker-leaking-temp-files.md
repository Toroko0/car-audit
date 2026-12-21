# Candidate: Media Transcode Worker Leaking Temp Disk Files
Target: playbooks/technology/software/backend/media-and-binary-pipelines.md
Rule: Deleting scratch video and archive files only on happy-path completion fills worker disks whenever malformed inputs fail mid-job. Wrap scratch directories in unconditional finally cleanup and disk-usage monitors.
Source Context: Asynchronous media transcoding worker service
Evidence: Upload processing fleet halts overnight with no-space-left errors after malformed clips accumulate.
