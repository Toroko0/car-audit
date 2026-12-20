# Candidate: Scientific Notebooks With Out-of-Order Hidden Cell State
Target: playbooks/technology/data-and-science/scientific-computing-and-reproducibility.md
Rule: Publishing analysis findings from interactive notebooks edited non-linearly hides mutated variables and deleted cells so results fail to reproduce when run top to bottom. Enforce clean-kernel restart-and-run-all verification and extract reusable logic into tested versioned modules.
Source Context: reproducible computational research workflow
Evidence: Peer reviewers encounter NameError exceptions and divergent figures when executing published notebooks from a fresh kernel.
