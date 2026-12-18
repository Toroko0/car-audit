# Candidate: Video Export Color Space Shift
Target: playbooks/creative-and-media/audio-and-video/video-editing-and-post-production.md
Rule: Exporting a Rec.709 video project using a Rec.2020 (HDR) color tag without tone mapping results in a washed-out, desaturated image on standard displays. Fix: Ensure the export color space matches the timeline working space and the target delivery platform (e.g., SDR/Rec.709 for web).
Source Context: exporting a YouTube vlog shot on an iPhone with HDR enabled, edited on an SDR monitor.
Evidence: The video looks vibrant inside the NLE but appears grey and flat when uploaded to YouTube.
