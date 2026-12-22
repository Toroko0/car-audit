# Candidate: Scientific Notebook Out-Of-Order Execution
Target: playbooks/technology/data-and-science/scientific-computing-and-reproducibility.md
Rule: Publishing computational notebooks after running cells out of order leaves hidden in-memory variable mutations that fail when re-executed top to bottom; run restart-and-run-all cleanly before committing results or exporting figures.
Source Context: Reproducible research analysis notebook
Evidence: Peer reviewers encountered NameError exceptions reproducing figure plots because an earlier deleted cell had seeded a global variable.
