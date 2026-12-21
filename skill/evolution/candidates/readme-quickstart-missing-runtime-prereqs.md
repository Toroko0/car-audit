# Candidate: README Quickstart Missing Runtime Prerequisites
Target: playbooks/knowledge-and-communication/writing-and-comms/api-docs-and-readmes.md
Rule: Starting quickstart guides at the install command without listing supported runtime versions and required env vars breaks onboarding on clean machines. Declare exact prerequisites before the first shell snippet.
Source Context: Open-source repository README quickstart
Evidence: Fresh contributors hit cryptic build errors due to an undocumented major runtime version mismatch.
