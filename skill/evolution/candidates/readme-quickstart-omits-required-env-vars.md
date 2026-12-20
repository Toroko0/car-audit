# Candidate: README Quickstart Omits Required Environment Variables
Target: playbooks/knowledge-and-communication/writing-and-comms/api-docs-and-readmes.md
Rule: Documenting install-and-run commands in a README without enumerating mandatory environment variables or providing a sample env file makes first-run setup fail immediately with cryptic missing-config exceptions. Ship a documented example env template and link it directly inside the quickstart section.
Source Context: Open-source developer repository onboarding documentation
Evidence: New contributors following the exact three-line quickstart hit an immediate startup crash due to three undocumented required variables.
