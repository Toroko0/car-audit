# Candidate: Single Global RNG Seed Fails Across Parallel Workers
Target: playbooks/technology/data-and-science/scientific-computing-and-reproducibility.md
Rule: Setting only a single global random seed does not guarantee reproducible outputs across multithreaded workers or asynchronous numeric kernels with variable scheduling order. Spawn independent per-worker seed sequences from a root seed and enable deterministic execution flags for audit runs.
Source Context: parallel scientific simulation runtime
Evidence: Identical simulation configs with one global seed diverge across runs when worker threads share or race on global generator state.
