# Candidate: Scientific Script Ignoring Floating-Point Denormals
Target: playbooks/technology/data-and-science/scientific-computing-and-reproducibility.md
Rule: Using exact float equality checks across ARM and x86 runners turns harmless rounding differences into spurious reproducibility failures. Assert numerical agreement using explicit relative and absolute tolerances.
Source Context: Cross-platform scientific verification suite
Evidence: Identical linear algebra notebook passes on workstation yet fails automated CI check.
