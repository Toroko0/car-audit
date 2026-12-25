# Candidate: Nested Build Output Paths Exceeding Legacy Length Limits

Target: playbooks/technology/software/infra-and-sre/build-systems-and-packaging.md
Rule: Deeply nested dependency caches inside packaging pipelines pass on Unix runners but fail abruptly on Windows agents when absolute paths cross legacy character ceilings. Pin build workspaces to short root paths and flatten intermediate archive directories.
Source Context: Cross-platform automated software packaging and artifact build pipeline
Evidence: Reliability engineering guidance recommends validating build reproducibility across target operating environment limits
