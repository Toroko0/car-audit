# Candidate: Scientific Pipelines Omit Dependency Lockfiles and Break Re-Runs
Target: playbooks/technology/data-and-science/scientific-computing-and-reproducibility.md
Rule: Commit exact pinned environment lockfiles alongside analysis code and container image digests before publishing research results. Floating version ranges silently upgrade numerical libraries and shift floating-point outputs months later.
Source Context: Research repository listing unpinned package names inside a plain requirements file
Evidence: Re-running published figures a year later raised breaking API errors after major library releases; committing locked hashes made the environment fully reproducible.
