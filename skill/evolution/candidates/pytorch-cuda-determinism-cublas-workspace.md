# Candidate: PyTorch CUDA Determinism Requires CUBLAS_WORKSPACE_CONFIG Before Init
Target: playbooks/technology/data-and-science/scientific-computing-and-reproducibility.md
Rule: Set `CUBLAS_WORKSPACE_CONFIG` (`:4096:8` or `:16:8`) in the process environment before importing or initializing CUDA alongside `torch.use_deterministic_algorithms(True)`; enabling determinism alone throws runtime errors on cuBLAS operations.
Source Context: GPU-accelerated neural network training script requiring reproducible runs
Evidence: Calling `torch.use_deterministic_algorithms(True)` without `CUBLAS_WORKSPACE_CONFIG` raises a `RuntimeError` during cuBLAS linear algebra or backward passes.
