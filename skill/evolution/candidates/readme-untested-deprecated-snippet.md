# Candidate: API READMEs Use Deprecated Endpoints Inside Opening Quickstart
Target: playbooks/knowledge-and-communication/writing-and-comms/api-docs-and-readmes.md
Rule: Test documented README curl and SDK quickstart examples automatically against staging inside continuous integration pipelines. Unchecked prose snippets silently rot as endpoints evolve.
Source Context: Developer portal featuring v1 sample calls retired two releases earlier
Evidence: Automated snippet smoke tests caught broken examples before merging documentation updates.
