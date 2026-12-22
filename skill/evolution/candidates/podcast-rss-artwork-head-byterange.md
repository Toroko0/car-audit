# Candidate: Verify HTTP HEAD, Byte-Range Support, and Opaque RGB Artwork in Podcast Feeds
Target: playbooks/creative-and-media/audio-and-video/podcasts-and-interview-shows.md
Rule: Serve podcast cover art as opaque RGB JPG or PNG between 1400x1400 and 3000x3000 px (no CMYK or alpha transparency) on hosts that allow HTTP `HEAD` and byte-range requests; directory validators reject non-compliant assets and streaming clients stall without byte-range support.
Source Context: Podcast RSS feed submission and media host pre-flight check
Evidence: Transparent PNGs, CMYK exports, or hosts blocking `HEAD` requests fail podcast directory ingestion silently or with generic artwork errors.
