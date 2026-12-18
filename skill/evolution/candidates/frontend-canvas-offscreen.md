# Candidate: Main Thread Canvas Bottleneck
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Utilize OffscreenCanvas in a Web Worker for complex, continuous rendering to keep the main thread free for UI interactions.
Source Context: Complex data visualization
Evidence: Users could not click buttons on the page because the heavy canvas rendering loop dominated the main thread.
