# Candidate: Camera Hardware Lock
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Iterate over all MediaStream tracks and call track.stop() explicitly when ending a video call to release the hardware camera light.
Source Context: Video conferencing component
Evidence: Users complained their laptop camera light stayed on indefinitely after they hung up the call in the web application.
