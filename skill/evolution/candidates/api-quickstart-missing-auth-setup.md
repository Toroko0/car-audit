# Candidate: API Quickstart Guides Skipping Authentication Prerequisite Steps
Target: playbooks/knowledge-and-communication/writing-and-comms/api-docs-and-readmes.md
Rule: Showing endpoint request snippets that assume pre-configured environment variables or API keys without documenting where to generate credentials stalls first-time developers before their first 200 response. Link directly to token setup, required scopes, and rate-limit defaults at the top of every quickstart.
Source Context: developer api onboarding documentation
Evidence: New integrators hit immediate 401 errors when quickstart commands omit credential generation steps and exact header formatting.
