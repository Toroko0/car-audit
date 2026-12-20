# Candidate: HLS Segment Transcoding PTS Discontinuity Video Freeze

Target: playbooks/technology/software/backend/media-and-binary-pipelines.md
Rule: Concatenating HLS video segments without resetting Presentation Time Stamps causes media player playback freezes across segment boundaries. Insert EXT-X-DISCONTINUITY tags in HLS playlists when PTS resets occur.
Source Context: HLS video segmenter and streaming playlist generator
Evidence: Video player froze at segment 5 transition due to unhandled timestamp reset.
