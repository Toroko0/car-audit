# Candidate: Overlapping Experiments Causing Interaction Skew
Target: playbooks/technology/data-and-science/ab-testing-and-experimentation.md
Rule: Launching concurrent experiments modifying the same critical funnel page without mutual exclusion layers lets interaction effects cancel or exaggerate measured gains. Assign mutually exclusive namespaces for overlapping surfaces.
Source Context: Multi-team online experimentation governance
Evidence: Two separately winning pricing tests drop combined conversion when deployed together.
