# Candidate: Garbage Collection Allocations Inside Hot Game Loop
Target: playbooks/technology/games-and-interactive/core-loops-and-progression.md
Rule: When per-frame update loops allocate fresh objects or formatted strings, periodic garbage collection causes jarring frame hitches; pre-allocate reusable buffers and pool short-lived effects.
Source Context: Action game profiling tracing regular 40ms stutters during busy combat waves
Evidence: Reusing pre-allocated collections inside the frame loop flattened frame times cleanly.
