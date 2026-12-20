# Candidate: CLI Unbounded Glob Traversal Performance Stall

Target: playbooks/technology/software/backend/cli-and-developer-tools.md
Rule: Executing recursive directory file scans in CLI tools without ignoring dependency trees, build outputs, or symlinks causes severe execution stalls and memory exhaustion on large codebases.
Source Context: Developer CLI project workspace scanner and file walker
Evidence: CLI static analyzer execution stalled for several minutes due to recursive file search traversing node_modules and target build output directories.
