# Candidate: Technical READMEs Missing Supported Runtime Version Matrix
Target: playbooks/knowledge-and-communication/writing-and-comms/api-docs-and-readmes.md
Rule: Publishing library installation guides without listing minimum supported language, OS, or dependency versions causes first-time users to hit cryptic syntax errors on older runtimes. Place an explicit compatibility matrix near the top of every README and test setup steps in CI.
Source Context: open-source library documentation
Evidence: New users open duplicate installation issues when unsupported runtime versions fail without a clear prerequisite table.
