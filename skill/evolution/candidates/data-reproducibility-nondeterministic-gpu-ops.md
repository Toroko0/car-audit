# Candidate: Non-Deterministic GPU Kernels Breaking Reproducibility
Target: playbooks/technology/data-and-science/scientific-computing-and-reproducibility.md
Rule: Fixing Python and NumPy seeds while leaving cuDNN autotuning and non-deterministic GPU atomic reductions enabled produces irreproducible training runs. Enable deterministic algorithm flags and disable cuDNN benchmark mode when exact reproducibility is required.
Source Context: Deep learning scientific reproducibility
Evidence: Identical training scripts diverge across runs on the same GPU when cuDNN benchmark selects different convolution kernels
