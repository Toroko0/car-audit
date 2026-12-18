# Candidate: Audio GC Stuttering
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Avoid creating short-lived objects inside tight `onaudioprocess` loops (ScriptProcessorNode) to prevent Garbage Collection pauses from causing audio stuttering.
Source Context: Custom Web Audio processing
Evidence: The generated audio crackled and popped randomly because the garbage collector froze the main thread for 15ms.
