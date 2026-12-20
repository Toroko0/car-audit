# Candidate: CLI Glob Pattern Dotfile Involuntary File Matching Leak

Target: playbooks/technology/software/backend/cli-and-developer-tools.md
Rule: Matching project files with glob star patterns without explicit dotfile exclusions matches hidden files into deployment artifacts. Set dot false explicitly in CLI file discovery globs.
Source Context: CLI artifact bundler and file glob matcher
Evidence: Packaging CLI included hidden env secrets file in production deployment zip bundle.
