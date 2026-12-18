# Candidate: FFmpeg Concat Playlist Permits SSRF and Local File Read

Target: playbooks/technology/software/backend/media-and-binary-pipelines.md
Rule: FFmpeg HLS and playlist stitching processing must set safe input flags and restrict allowed protocols to prevent malicious playlists from referencing sensitive local filesystem paths or internal cloud metadata service endpoints.
Source Context: User submitted media playlist processing engine
Evidence: Processing an M3U8 playlist referencing internal cloud metadata URLs leaks instance credentials into generated video segments.
