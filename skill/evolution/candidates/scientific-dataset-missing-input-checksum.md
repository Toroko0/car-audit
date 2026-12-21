# Candidate: Scientific Dataset Missing Input Checksum
Target: playbooks/technology/data-and-science/scientific-computing-and-reproducibility.md
Rule: Running analysis pipelines against mutable file paths without recording input hashes prevents detecting silent upstream data edits. Store immutable raw snapshots paired with checksums in the run manifest.
Source Context: Computational science data provenance
Evidence: Re-running the published script fails to match table values after a silent CSV refresh.
