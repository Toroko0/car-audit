# Candidate: Unpinned Floating-Point Seeds Break Scientific Reproducibility
Target: playbooks/technology/data-and-science/scientific-computing-and-reproducibility.md
Rule: Running stochastic notebooks without recording package versions, random generator seeds, and exact hardware backend flags prevents collaborators from reproducing published numerical results. Capture locked dependency manifests and pin explicit PRNG seeds at every script entry point.
Source Context: computational research reproducibility workflows
Evidence: Rerunning an analysis notebook after a minor library upgrade altered bootstrapped confidence intervals due to changed default RNG algorithms.
