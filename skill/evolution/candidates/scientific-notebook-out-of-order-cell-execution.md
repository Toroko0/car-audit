# Candidate: Out-of-Order Notebook Execution Masks Hidden Mutable State
Target: playbooks/technology/data-and-science/scientific-computing-and-reproducibility.md
Rule: Exporting a computational notebook executed out of top-to-bottom order preserves results produced by deleted or re-ordered cells that vanish on a clean run. Always verify reproducibility with a clean kernel restart and run-all execution in CI.
Source Context: Research analysis repository publishing executable computational notebooks
Evidence: Re-executing an archived notebook from cell 1 fails with NameError because an intermediate variable existed only in an overwritten prior cell.
