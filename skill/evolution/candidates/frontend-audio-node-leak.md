# Candidate: Audio Node Memory Leak
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Call disconnect() on Web Audio API nodes (e.g., GainNode, OscillatorNode) when they are no longer in use to prevent memory leaks.
Source Context: Synthesizer web app
Evidence: The browser tab crashed after playing 10,000 notes because detached oscillator nodes piled up in memory.
