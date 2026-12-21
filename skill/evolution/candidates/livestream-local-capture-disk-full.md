# Candidate: Live Recording Failing on Nearly Full Local Disk
Target: playbooks/creative-and-media/audio-and-video/live-streams-and-broadcast-setups.md
Rule: When recording local backup video without checking remaining disk space beforehand, captures stop silently halfway through long broadcasts; verify at least double the expected file size is free before going live.
Source Context: Two-hour webinar losing the final 25 minutes of local HD backup when storage filled up
Evidence: Adding a free-disk check to pre-flight checklists prevented mid-show recording cutoffs.