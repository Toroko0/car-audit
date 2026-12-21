# Candidate: Benchmark Evaluations Compare Unmatched Hardware or Cache States
Target: playbooks/knowledge-and-communication/research-and-analysis/benchmark-and-methodology-design.md
Rule: Control hardware class, warm-versus-cold cache state, concurrency level, and input dataset identically across every system compared in a performance benchmark. Publishing asymmetric runs misleads engineers into adopting slower or costlier stacks.
Source Context: Tool comparison blog benchmarking a cold-start database against a warm cached incumbent
Evidence: Re-running both engines on identical VM specs and warm caches reversed the published latency ranking; documenting full reproducibility scripts kept benchmark conclusions trustworthy.
