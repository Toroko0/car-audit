# Candidate: Autoplay Blocked by Browser
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Always include the "muted" and "playsinline" attributes on HTML5 video elements if you expect them to autoplay on mobile devices.
Source Context: Hero background video
Evidence: The background video resulted in a blank black box on iOS Safari because the OS blocked unmuted autoplay.
