# Candidate: Docs Omitting Minimum Supported Version
Target: playbooks/knowledge-and-communication/writing-and-comms/api-docs-and-readmes.md
Rule: When installation guides skip explicit minimum runtime or OS versions, beginners hit cryptic build errors on older local machines; place supported version badges and prerequisites right above the first install command.
Source Context: Open-source package issue queue flooded with install failures on outdated local runtimes
Evidence: Adding a clear version prerequisite line eliminated repetitive environment-mismatch bug reports.