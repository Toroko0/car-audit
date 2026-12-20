# Candidate: Audio GC Interruptions
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Pre-allocate audio buffers and avoid creating new objects in tight audio processing loops to prevent Garbage Collection audio stuttering.
Source Context: Real-time audio processing
Evidence: The audio crackled and popped randomly due to 10ms Garbage Collection pauses blocking the main thread.
