# Candidate: README Quickstart With Unverified Code Snippet
Target: playbooks/knowledge-and-communication/writing-and-comms/api-docs-and-readmes.md
Rule: When copy-paste quickstart examples are edited manually without automated checks, renamed flags silently break new users; validate documentation snippets in CI or execute them during release verification.
Source Context: Developer library release receiving repeated setup bug reports on the getting-started page
Evidence: A renamed environment variable in the README broke fresh installs for two weeks after launch.