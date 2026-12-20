# Candidate: FFmpeg HLS Playlist Path Traversal
Target: playbooks/technology/software/backend/media-and-binary-pipelines.md
Rule: When passing user-provided HTTP Live Streaming (HLS) `.m3u8` playlists to FFmpeg, sanitize the playlist contents to strip absolute paths and directory traversal (`../`) sequences to prevent arbitrary file read attacks.
Source Context: Video transcoding pipeline processing user HLS manifests
Evidence: An attacker supplied an HLS playlist containing the chunk path `file:///etc/passwd`, causing FFmpeg to concatenate the sensitive system file into the transcoded video output.