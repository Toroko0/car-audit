# Candidate: Long Tasks Blocking INP
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Yield to the main thread using setTimeout or scheduler.yield() during heavy data processing to improve Interaction to Next Paint (INP).
Source Context: Client-side CSV parsing
Evidence: Clicking a button during the 2-second CSV parsing loop froze the UI entirely, severely degrading the INP metric.
