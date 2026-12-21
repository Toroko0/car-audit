# Candidate: Scientific Notebooks Run Out of Order Produce Non-Reproducible Figures
Target: playbooks/technology/data-and-science/scientific-computing-and-reproducibility.md
Rule: Require a clean restart-and-run-all execution check before committing computational notebooks or exporting publication figures. Out-of-order interactive cell edits leave hidden global variables in memory that break reproduction for other researchers.
Source Context: Research repository publishing an analysis notebook whose final plot relied on a deleted cell variable
Evidence: Re-running the notebook from a fresh kernel threw a NameError halfway through figure generation; adding automated fresh-kernel execution checks in CI guaranteed top-to-bottom reproducibility.
